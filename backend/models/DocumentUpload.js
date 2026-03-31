const mongoose = require('mongoose');

const documentUploadSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fileName: { type: String, required: true },
  filePath: { type: String, required: true },
  fileType: { type: String },
  description: { type: String },
  accessRoles: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('DocumentUpload', documentUploadSchema);
