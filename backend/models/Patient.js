const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  patientId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  gender: { type: String, required: true },
  age: { type: Number, required: true },
  dateOfBirth: { type: Date, required: true },
  bloodGroup: { type: String },
  phone: { type: String, required: true },
  email: { type: String },
  address: { type: String },
  emergencyContact: { type: String },
  maritalStatus: { type: String },
  occupation: { type: String },
  allergies: { type: String },
  chronicDiseases: { type: String },
  familyHistory: { type: String },
  insuranceDetails: { type: String },
  photo: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  deleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
