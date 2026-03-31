const express = require('express');
const auditLogController = require('../controllers/auditLogController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('Admin'), auditLogController.createAuditLog);
router.get('/', protect, authorizeRoles('Admin'), auditLogController.getAuditLogs);
router.get('/:id', protect, authorizeRoles('Admin'), auditLogController.getAuditLogById);
router.delete('/:id', protect, authorizeRoles('Admin'), auditLogController.deleteAuditLog);

module.exports = router;
