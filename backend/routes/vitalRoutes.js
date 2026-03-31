const express = require('express');
const vitalController = require('../controllers/vitalController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin', 'Nurse'), vitalController.createVital);
router.get('/', protect, vitalController.getVitals);
router.get('/:id', protect, vitalController.getVitalById);
router.put('/:id', protect, authorizeRoles('Admin', 'Nurse'), vitalController.updateVital);
router.delete('/:id', protect, authorizeRoles('Admin'), vitalController.deleteVital);

module.exports = router;
