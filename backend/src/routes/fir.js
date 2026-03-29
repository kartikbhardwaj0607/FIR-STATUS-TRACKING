const express = require('express');
const router = express.Router();
const { fileFIR, getMyFIRs, getFIRById, getAllFIRs, decideFIR, updateStatus, getStats } = require('../controllers/firController');
const { protect, adminOnly, clientOnly } = require('../middleware/auth');
const { BHOPAL_STATIONS, FIR_STATUSES, FIR_TYPES } = require('../config/constants');

// Public: Get station list and status options
router.get('/meta', (req, res) => {
  res.json({ success: true, stations: BHOPAL_STATIONS, statuses: FIR_STATUSES, types: FIR_TYPES });
});

// Admin: Get stats
router.get('/stats', protect, adminOnly, getStats);

// Admin: Get all FIRs
router.get('/', protect, adminOnly, getAllFIRs);

// Client: File new FIR
router.post('/', protect, clientOnly, fileFIR);

// Client: Get own FIRs
router.get('/mine', protect, clientOnly, getMyFIRs);

// Shared: Get single FIR (client sees own, admin sees all)
router.get('/:id', protect, getFIRById);

// Admin: Accept/Reject FIR
router.patch('/:id/decide', protect, adminOnly, decideFIR);

// Admin: Update status
router.patch('/:id/status', protect, adminOnly, updateStatus);

module.exports = router;
