const express = require('express');
const patientController = require('../controllers/patientController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const multer = require('multer');
const router = express.Router();

// Multer setup for patient photo
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Register new patient
router.post('/', protect, authorizeRoles('Admin', 'Receptionist'), upload.single('photo'), patientController.createPatient);

// Get all patients
router.get('/', protect, patientController.getPatients);

// Get patient by ID
router.get('/:id', protect, patientController.getPatientById);

// Update patient
router.put('/:id', protect, authorizeRoles('Admin', 'Receptionist'), upload.single('photo'), patientController.updatePatient);

// Soft delete patient
router.delete('/:id', protect, authorizeRoles('Admin'), patientController.deletePatient);

module.exports = router;
