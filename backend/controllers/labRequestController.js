const LabRequest = require('../models/LabRequest');

// Create lab request
exports.createLabRequest = async (req, res, next) => {
  try {
    const { patient, requestedBy, testName, category, priority, notes } = req.body;
    const labRequest = await LabRequest.create({
      patient, requestedBy, testName, category, priority, notes
    });
    res.status(201).json({ message: 'Lab request created', labRequest });
  } catch (error) {
    next(error);
  }
};

// Get all lab requests (with filters)
exports.getLabRequests = async (req, res, next) => {
  try {
    const { patient, status } = req.query;
    const query = {};
    if (patient) query.patient = patient;
    if (status) query.status = status;
    const labRequests = await LabRequest.find(query)
      .populate('patient', 'fullName patientId')
      .populate('requestedBy', 'fullName')
      .sort({ createdAt: -1 });
    res.json(labRequests);
  } catch (error) {
    next(error);
  }
};

// Get lab request by ID
exports.getLabRequestById = async (req, res, next) => {
  try {
    const labRequest = await LabRequest.findById(req.params.id)
      .populate('patient', 'fullName patientId')
      .populate('requestedBy', 'fullName');
    if (!labRequest) return res.status(404).json({ message: 'Lab request not found' });
    res.json(labRequest);
  } catch (error) {
    next(error);
  }
};

// Update lab request (status, result, report upload)
exports.updateLabRequest = async (req, res, next) => {
  try {
    const labRequest = await LabRequest.findById(req.params.id);
    if (!labRequest) return res.status(404).json({ message: 'Lab request not found' });
    Object.assign(labRequest, req.body);
    if (req.file) labRequest.reportFile = req.file.path;
    await labRequest.save();
    res.json({ message: 'Lab request updated', labRequest });
  } catch (error) {
    next(error);
  }
};

// Delete lab request
exports.deleteLabRequest = async (req, res, next) => {
  try {
    const labRequest = await LabRequest.findById(req.params.id);
    if (!labRequest) return res.status(404).json({ message: 'Lab request not found' });
    await labRequest.remove();
    res.json({ message: 'Lab request deleted' });
  } catch (error) {
    next(error);
  }
};
