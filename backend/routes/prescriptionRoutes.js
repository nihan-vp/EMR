const express = require('express');
const prescriptionController = require('../controllers/prescriptionController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin', 'Doctor'), prescriptionController.createPrescription);
router.get('/', protect, prescriptionController.getPrescriptions);
router.get('/:id', protect, prescriptionController.getPrescriptionById);
router.put('/:id', protect, authorizeRoles('Admin', 'Doctor', 'Pharmacist'), prescriptionController.updatePrescription);
router.delete('/:id', protect, authorizeRoles('Admin'), prescriptionController.deletePrescription);

module.exports = router;
