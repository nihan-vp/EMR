const DocumentUpload = require('../models/DocumentUpload');

// Upload document
exports.uploadDocument = async (req, res, next) => {
  try {
    const { patient, description, accessRoles } = req.body;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const document = await DocumentUpload.create({
      patient,
      uploadedBy: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      description,
      accessRoles: accessRoles ? accessRoles.split(',') : []
    });
    res.status(201).json({ message: 'Document uploaded', document });
  } catch (error) {
    next(error);
  }
};

// Get documents (optionally by patient)
exports.getDocuments = async (req, res, next) => {
  try {
    const { patient } = req.query;
    const query = {};
    if (patient) query.patient = patient;
    const documents = await DocumentUpload.find(query).sort({ createdAt: -1 });
    res.json(documents);
  } catch (error) {
    next(error);
  }
};

// Download document
exports.downloadDocument = async (req, res, next) => {
  try {
    const document = await DocumentUpload.findById(req.params.id);
    if (!document) return res.status(404).json({ message: 'Document not found' });
    res.download(document.filePath, document.fileName);
  } catch (error) {
    next(error);
  }
};

// Delete document
exports.deleteDocument = async (req, res, next) => {
  try {
    const document = await DocumentUpload.findById(req.params.id);
    if (!document) return res.status(404).json({ message: 'Document not found' });
    await document.remove();
    res.json({ message: 'Document deleted' });
  } catch (error) {
    next(error);
  }
};
