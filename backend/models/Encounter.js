const mongoose = require('mongoose');

const encounterSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  subjective: { type: String },
  objective: { type: String },
  assessment: { type: String },
  plan: { type: String },
  notes: { type: String },
  diagnosis: { type: String },
  treatmentPlan: { type: String },
  followUpDate: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Encounter', encounterSchema);
