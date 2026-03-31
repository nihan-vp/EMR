const Patient = require('../models/Patient');
const { v4: uuidv4 } = require('uuid');

// Register new patient
exports.createPatient = async (req, res, next) => {
  try {
    const {
      fullName, gender, age, dateOfBirth, bloodGroup, phone, email, address,
      emergencyContact, maritalStatus, occupation, allergies, chronicDiseases,
      familyHistory, insuranceDetails
    } = req.body;
    const patientId = 'P-' + uuidv4().slice(0, 8).toUpperCase();
    const patient = await Patient.create({
      patientId, fullName, gender, age, dateOfBirth, bloodGroup, phone, email, address,
      emergencyContact, maritalStatus, occupation, allergies, chronicDiseases,
      familyHistory, insuranceDetails, photo: req.file ? req.file.path : '', createdBy: req.user._id
    });
    res.status(201).json({ message: 'Patient registered', patient });
  } catch (error) {
    next(error);
  }
};

// Get all patients (with search, filter, pagination)
exports.getPatients = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const query = { deleted: false };
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { patientId: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }
    const patients = await Patient.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    const total = await Patient.countDocuments(query);
    res.json({ patients, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    next(error);
  }
};

// Get patient by ID
exports.getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient || patient.deleted) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (error) {
    next(error);
  }
};

// Update patient
exports.updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient || patient.deleted) return res.status(404).json({ message: 'Patient not found' });
    Object.assign(patient, req.body);
    if (req.file) patient.photo = req.file.path;
    await patient.save();
    res.json({ message: 'Patient updated', patient });
  } catch (error) {
    next(error);
  }
};

// Soft delete patient
exports.deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient || patient.deleted) return res.status(404).json({ message: 'Patient not found' });
    patient.deleted = true;
    await patient.save();
    res.json({ message: 'Patient deleted' });
  } catch (error) {
    next(error);
  }
};
