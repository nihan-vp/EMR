const Prescription = require('../models/Prescription');

// Create prescription
exports.createPrescription = async (req, res, next) => {
  try {
    const { patient, doctor, appointment, medicines, notes } = req.body;
    const prescription = await Prescription.create({
      patient, doctor, appointment, medicines, notes, prescribedBy: req.user._id
    });
    res.status(201).json({ message: 'Prescription created', prescription });
  } catch (error) {
    next(error);
  }
};

// Get all prescriptions (with filters)
exports.getPrescriptions = async (req, res, next) => {
  try {
    const { patient, doctor, status } = req.query;
    const query = {};
    if (patient) query.patient = patient;
    if (doctor) query.doctor = doctor;
    if (status) query.status = status;
    const prescriptions = await Prescription.find(query)
      .populate('patient', 'fullName patientId')
      .populate('doctor', 'fullName')
      .populate('appointment')
      .populate('medicines.medicine')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    next(error);
  }
};

// Get prescription by ID
exports.getPrescriptionById = async (req, res, next) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('patient', 'fullName patientId')
      .populate('doctor', 'fullName')
      .populate('appointment')
      .populate('medicines.medicine');
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    res.json(prescription);
  } catch (error) {
    next(error);
  }
};

// Update prescription (e.g., mark dispensed)
exports.updatePrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    Object.assign(prescription, req.body);
    await prescription.save();
    res.json({ message: 'Prescription updated', prescription });
  } catch (error) {
    next(error);
  }
};

// Delete prescription
exports.deletePrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    await prescription.remove();
    res.json({ message: 'Prescription deleted' });
  } catch (error) {
    next(error);
  }
};
