import mongoose from 'mongoose';

export const SEVERITIES = ['low', 'medium', 'high', 'critical'];
export const STATUSES = ['open', 'investigating', 'resolved'];

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Incident title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    service: {
      type: String,
      required: [true, 'Affected service name is required'],
      trim: true,
      maxlength: [60, 'Service name cannot exceed 60 characters'],
    },
    severity: {
      type: String,
      enum: SEVERITIES,
      default: 'medium',
    },
    status: {
      type: String,
      enum: STATUSES,
      default: 'open',
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    runbookNote: {
      type: String,
      trim: true,
      maxlength: [500, 'Runbook note cannot exceed 500 characters'],
      default: '',
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const Incident = mongoose.model('Incident', incidentSchema);
