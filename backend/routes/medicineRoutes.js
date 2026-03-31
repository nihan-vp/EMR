const express = require('express');
const medicineController = require('../controllers/medicineController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin', 'Pharmacist'), medicineController.createMedicine);
router.get('/', protect, medicineController.getMedicines);
router.get('/:id', protect, medicineController.getMedicineById);
router.put('/:id', protect, authorizeRoles('Admin', 'Pharmacist'), medicineController.updateMedicine);
router.delete('/:id', protect, authorizeRoles('Admin', 'Pharmacist'), medicineController.deleteMedicine);

module.exports = router;
