const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin', 'Receptionist'), appointmentController.createAppointment);
router.get('/', protect, appointmentController.getAppointments);
router.get('/:id', protect, appointmentController.getAppointmentById);
router.put('/:id', protect, authorizeRoles('Admin', 'Receptionist'), appointmentController.updateAppointment);
router.delete('/:id', protect, authorizeRoles('Admin'), appointmentController.deleteAppointment);

module.exports = router;
