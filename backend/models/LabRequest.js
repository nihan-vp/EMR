const mongoose = require('mongoose');

const labRequestSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  testName: { type: String, required: true },
  category: { type: String },
  priority: { type: String, enum: ['normal', 'urgent'], default: 'normal' },
  notes: { type: String },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  sampleCollectedDate: { type: Date },
  resultDate: { type: Date },
  reportFile: { type: String },
  abnormal: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('LabRequest', labRequestSchema);
