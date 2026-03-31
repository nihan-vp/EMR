const AuditLog = require('../models/AuditLog');

// Create audit log
exports.createAuditLog = async (req, res, next) => {
  try {
    const { user, action, module, targetId, details } = req.body;
    const auditLog = await AuditLog.create({
      user, action, module, targetId, details
    });
    res.status(201).json({ message: 'Audit log created', auditLog });
  } catch (error) {
    next(error);
  }
};

// Get all audit logs (with filters)
exports.getAuditLogs = async (req, res, next) => {
  try {
    const { user, module } = req.query;
    const query = {};
    if (user) query.user = user;
    if (module) query.module = module;
    const auditLogs = await AuditLog.find(query).sort({ createdAt: -1 });
    res.json(auditLogs);
  } catch (error) {
    next(error);
  }
};

// Get audit log by ID
exports.getAuditLogById = async (req, res, next) => {
  try {
    const auditLog = await AuditLog.findById(req.params.id);
    if (!auditLog) return res.status(404).json({ message: 'Audit log not found' });
    res.json(auditLog);
  } catch (error) {
    next(error);
  }
};

// Delete audit log
exports.deleteAuditLog = async (req, res, next) => {
  try {
    const auditLog = await AuditLog.findById(req.params.id);
    if (!auditLog) return res.status(404).json({ message: 'Audit log not found' });
    await auditLog.remove();
    res.json({ message: 'Audit log deleted' });
  } catch (error) {
    next(error);
  }
};
