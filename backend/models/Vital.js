const mongoose = require('mongoose');

const vitalSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  nurse: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  temperature: { type: Number },
  bloodPressure: { type: String },
  pulse: { type: Number },
  oxygenSaturation: { type: Number },
  respiratoryRate: { type: Number },
  weight: { type: Number },
  height: { type: Number },
  nursingNotes: { type: String },
  medicationAdministered: { type: String },
  patientCareNotes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Vital', vitalSchema);
