const mongoose = require('mongoose');
const { BHOPAL_STATIONS, FIR_STATUSES, FIR_TYPES } = require('../config/constants');

const statusLogSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: FIR_STATUSES,
      required: true,
    },
    note: {
      type: String,
      trim: true,
      default: '',
    },
    updatedBy: {
      type: String,
      default: 'System',
    },
    updatedByRole: {
      type: String,
      enum: ['client', 'admin', 'system'],
      default: 'system',
    },
  },
  { timestamps: true }
);

const firSchema = new mongoose.Schema(
  {
    firNumber: {
      type: String,
      unique: true,
    },
    type: {
      type: String,
      enum: FIR_TYPES,
      required: [true, 'Type (FIR or Complaint) is required'],
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters'],
    },
    incidentDate: {
      type: Date,
      required: [true, 'Incident date is required'],
    },
    incidentLocation: {
      type: String,
      required: [true, 'Incident location is required'],
      trim: true,
    },
    station: {
      type: String,
      enum: BHOPAL_STATIONS,
      required: [true, 'Police station is required'],
    },
    suspectDetails: {
      type: String,
      trim: true,
      default: '',
    },
    witnessDetails: {
      type: String,
      trim: true,
      default: '',
    },
    currentStatus: {
      type: String,
      enum: FIR_STATUSES,
      default: 'Pending',
    },
    assignedInspector: {
      type: String,
      trim: true,
      default: '',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
    requiresVisit: {
      type: Boolean,
      default: false,
    },
    statusLog: [statusLogSchema],
    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate FIR number before saving
firSchema.pre('save', async function (next) {
  if (!this.firNumber) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('FIR').countDocuments();
    const paddedCount = String(count + 1).padStart(6, '0');
    this.firNumber = `BPL-${year}-${paddedCount}`;
  }

  // Auto-add initial status log entry
  if (this.isNew) {
    this.statusLog.push({
      status: 'Pending',
      note: `${this.type} filed successfully. Awaiting review.`,
      updatedBy: 'System',
      updatedByRole: 'system',
    });
  }

  next();
});

const FIR = mongoose.model('FIR', firSchema);
module.exports = FIR;
