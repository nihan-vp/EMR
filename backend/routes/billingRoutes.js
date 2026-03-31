const express = require('express');
billingController = require('../controllers/billingController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin', 'Receptionist'), billingController.createBilling);
router.get('/', protect, billingController.getBillings);
router.get('/:id', protect, billingController.getBillingById);
router.put('/:id', protect, authorizeRoles('Admin', 'Receptionist'), billingController.updateBilling);
router.delete('/:id', protect, authorizeRoles('Admin'), billingController.deleteBilling);

module.exports = router;
