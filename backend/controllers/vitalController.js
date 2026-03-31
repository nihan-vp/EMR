const Vital = require('../models/Vital');

// Record vital
exports.createVital = async (req, res, next) => {
  try {
    const { patient, nurse, appointment, temperature, bloodPressure, pulse, oxygenSaturation, respiratoryRate, weight, height, nursingNotes, medicationAdministered, patientCareNotes } = req.body;
    const vital = await Vital.create({
      patient, nurse, appointment, temperature, bloodPressure, pulse, oxygenSaturation, respiratoryRate, weight, height, nursingNotes, medicationAdministered, patientCareNotes
    });
    res.status(201).json({ message: 'Vital recorded', vital });
  } catch (error) {
    next(error);
  }
};

// Get all vitals (with filters)
exports.getVitals = async (req, res, next) => {
  try {
    const { patient, nurse } = req.query;
    const query = {};
    if (patient) query.patient = patient;
    if (nurse) query.nurse = nurse;
    const vitals = await Vital.find(query)
      .populate('patient', 'fullName patientId')
      .populate('nurse', 'fullName')
      .populate('appointment')
      .sort({ createdAt: -1 });
    res.json(vitals);
  } catch (error) {
    next(error);
  }
};

// Get vital by ID
exports.getVitalById = async (req, res, next) => {
  try {
    const vital = await Vital.findById(req.params.id)
      .populate('patient', 'fullName patientId')
      .populate('nurse', 'fullName')
      .populate('appointment');
    if (!vital) return res.status(404).json({ message: 'Vital not found' });
    res.json(vital);
  } catch (error) {
    next(error);
  }
};

// Update vital
exports.updateVital = async (req, res, next) => {
  try {
    const vital = await Vital.findById(req.params.id);
    if (!vital) return res.status(404).json({ message: 'Vital not found' });
    Object.assign(vital, req.body);
    await vital.save();
    res.json({ message: 'Vital updated', vital });
  } catch (error) {
    next(error);
  }
};

// Delete vital
exports.deleteVital = async (req, res, next) => {
  try {
    const vital = await Vital.findById(req.params.id);
    if (!vital) return res.status(404).json({ message: 'Vital not found' });
    await vital.remove();
    res.json({ message: 'Vital deleted' });
  } catch (error) {
    next(error);
  }
};
