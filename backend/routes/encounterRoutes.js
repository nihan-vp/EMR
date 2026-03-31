const express = require('express');
const encounterController = require('../controllers/encounterController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin', 'Doctor'), encounterController.createEncounter);
router.get('/', protect, encounterController.getEncounters);
router.get('/:id', protect, encounterController.getEncounterById);
router.put('/:id', protect, authorizeRoles('Admin', 'Doctor'), encounterController.updateEncounter);
router.delete('/:id', protect, authorizeRoles('Admin'), encounterController.deleteEncounter);

module.exports = router;
