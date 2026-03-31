const Encounter = require('../models/Encounter');

// Create encounter
exports.createEncounter = async (req, res, next) => {
  try {
    const { patient, doctor, appointment, subjective, objective, assessment, plan, notes, diagnosis, treatmentPlan, followUpDate } = req.body;
    const encounter = await Encounter.create({
      patient, doctor, appointment, subjective, objective, assessment, plan, notes, diagnosis, treatmentPlan, followUpDate, createdBy: req.user._id
    });
    res.status(201).json({ message: 'Encounter created', encounter });
  } catch (error) {
    next(error);
  }
};

// Get all encounters (with filters)
exports.getEncounters = async (req, res, next) => {
  try {
    const { patient, doctor } = req.query;
    const query = {};
    if (patient) query.patient = patient;
    if (doctor) query.doctor = doctor;
    const encounters = await Encounter.find(query)
      .populate('patient', 'fullName patientId')
      .populate('doctor', 'fullName')
      .populate('appointment')
      .sort({ createdAt: -1 });
    res.json(encounters);
  } catch (error) {
    next(error);
  }
};

// Get encounter by ID
exports.getEncounterById = async (req, res, next) => {
  try {
    const encounter = await Encounter.findById(req.params.id)
      .populate('patient', 'fullName patientId')
      .populate('doctor', 'fullName')
      .populate('appointment');
    if (!encounter) return res.status(404).json({ message: 'Encounter not found' });
    res.json(encounter);
  } catch (error) {
    next(error);
  }
};

// Update encounter
exports.updateEncounter = async (req, res, next) => {
  try {
    const encounter = await Encounter.findById(req.params.id);
    if (!encounter) return res.status(404).json({ message: 'Encounter not found' });
    Object.assign(encounter, req.body);
    await encounter.save();
    res.json({ message: 'Encounter updated', encounter });
  } catch (error) {
    next(error);
  }
};

// Delete encounter
exports.deleteEncounter = async (req, res, next) => {
  try {
    const encounter = await Encounter.findById(req.params.id);
    if (!encounter) return res.status(404).json({ message: 'Encounter not found' });
    await encounter.remove();
    res.json({ message: 'Encounter deleted' });
  } catch (error) {
    next(error);
  }
};
