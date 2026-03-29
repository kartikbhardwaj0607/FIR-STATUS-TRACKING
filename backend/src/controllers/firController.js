const FIR = require('../models/FIR');
const { FIR_STATUSES } = require('../config/constants');

// Helper to get socket.io instance
const getIO = (req) => req.app.get('io');

// @desc  File a new FIR or Complaint
// @route POST /api/fir
// @access Private (client)
const fileFIR = async (req, res, next) => {
  try {
    const { type, title, description, incidentDate, incidentLocation, station, suspectDetails, witnessDetails } = req.body;

    const fir = await FIR.create({
      type,
      title,
      description,
      incidentDate,
      incidentLocation,
      station,
      suspectDetails,
      witnessDetails,
      client: req.user._id,
    });

    await fir.populate('client', 'name email phone');

    // Notify admin via socket
    getIO(req).emit('new_fir', { firId: fir._id, firNumber: fir.firNumber, type: fir.type });

    res.status(201).json({
      success: true,
      message: `${type} filed successfully.`,
      fir,
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all FIRs of current client
// @route GET /api/fir/mine
// @access Private (client)
const getMyFIRs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, type } = req.query;
    const filter = { client: req.user._id };
    if (status) filter.currentStatus = status;
    if (type) filter.type = type;

    const firs = await FIR.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-statusLog');

    const total = await FIR.countDocuments(filter);

    res.json({
      success: true,
      data: firs,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Get single FIR with status log
// @route GET /api/fir/:id
// @access Private (client owns it OR admin)
const getFIRById = async (req, res, next) => {
  try {
    const fir = await FIR.findById(req.params.id).populate('client', 'name email phone');

    if (!fir) {
      return res.status(404).json({ success: false, message: 'FIR not found.' });
    }

    // Client can only see their own FIR
    if (req.user.role === 'client' && fir.client._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    res.json({ success: true, fir });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all FIRs (admin)
// @route GET /api/fir
// @access Private (admin)
const getAllFIRs = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, type, station, search } = req.query;
    const filter = {};
    if (status) filter.currentStatus = status;
    if (type) filter.type = type;
    if (station) filter.station = station;
    if (search) {
      filter.$or = [
        { firNumber: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
      ];
    }

    const firs = await FIR.find(filter)
      .populate('client', 'name email phone')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-statusLog');

    const total = await FIR.countDocuments(filter);
    const pendingCount = await FIR.countDocuments({ currentStatus: 'Pending' });

    res.json({
      success: true,
      data: firs,
      pendingCount,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Admin: Accept or Reject FIR with note
// @route PATCH /api/fir/:id/decide
// @access Private (admin)
const decideFIR = async (req, res, next) => {
  try {
    const { decision, note, requiresVisit } = req.body;

    if (!['Accepted', 'Rejected', 'On Hold'].includes(decision)) {
      return res.status(400).json({ success: false, message: 'Decision must be Accepted, Rejected, or On Hold.' });
    }

    const fir = await FIR.findById(req.params.id);
    if (!fir) return res.status(404).json({ success: false, message: 'FIR not found.' });

    fir.currentStatus = decision;
    fir.requiresVisit = requiresVisit || false;
    fir.adminNotes = note || '';

    fir.statusLog.push({
      status: decision,
      note: note || '',
      updatedBy: 'Administrator',
      updatedByRole: 'admin',
    });

    await fir.save();
    await fir.populate('client', 'name email phone');

    // Real-time update
    getIO(req).to(`fir:${fir._id}`).emit('status_update', {
      firId: fir._id,
      currentStatus: fir.currentStatus,
      latestLog: fir.statusLog[fir.statusLog.length - 1],
    });

    // Also notify admin dashboard
    getIO(req).emit('fir_updated', { firId: fir._id, currentStatus: fir.currentStatus });

    res.json({ success: true, message: `FIR ${decision.toLowerCase()} successfully.`, fir });
  } catch (error) {
    next(error);
  }
};

// @desc  Admin: Update FIR status
// @route PATCH /api/fir/:id/status
// @access Private (admin)
const updateStatus = async (req, res, next) => {
  try {
    const { status, note, assignedInspector } = req.body;

    if (!FIR_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }

    const fir = await FIR.findById(req.params.id);
    if (!fir) return res.status(404).json({ success: false, message: 'FIR not found.' });

    fir.currentStatus = status;
    if (assignedInspector !== undefined) fir.assignedInspector = assignedInspector;

    fir.statusLog.push({
      status,
      note: note || '',
      updatedBy: assignedInspector ? `Insp. ${assignedInspector}` : 'Administrator',
      updatedByRole: 'admin',
    });

    await fir.save();
    await fir.populate('client', 'name email phone');

    // Real-time update to FIR room
    getIO(req).to(`fir:${fir._id}`).emit('status_update', {
      firId: fir._id,
      currentStatus: fir.currentStatus,
      latestLog: fir.statusLog[fir.statusLog.length - 1],
    });

    getIO(req).emit('fir_updated', { firId: fir._id, currentStatus: fir.currentStatus });

    res.json({ success: true, message: 'Status updated successfully.', fir });
  } catch (error) {
    next(error);
  }
};

// @desc  Get stats for admin dashboard
// @route GET /api/fir/stats
// @access Private (admin)
const getStats = async (req, res, next) => {
  try {
    const total = await FIR.countDocuments();
    const pending = await FIR.countDocuments({ currentStatus: 'Pending' });
    const resolved = await FIR.countDocuments({ currentStatus: 'Resolved' });
    const rejected = await FIR.countDocuments({ currentStatus: 'Rejected' });
    const firCount = await FIR.countDocuments({ type: 'FIR' });
    const complaintCount = await FIR.countDocuments({ type: 'Complaint' });

    res.json({ success: true, stats: { total, pending, resolved, rejected, firCount, complaintCount } });
  } catch (error) {
    next(error);
  }
};

module.exports = { fileFIR, getMyFIRs, getFIRById, getAllFIRs, decideFIR, updateStatus, getStats };
