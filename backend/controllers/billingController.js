const Billing = require('../models/Billing');

// Create billing
exports.createBilling = async (req, res, next) => {
  try {
    const { patient, appointment, items, discount, tax, total, paymentStatus, paymentMethod, invoiceNumber } = req.body;
    const billing = await Billing.create({
      patient, appointment, items, discount, tax, total, paymentStatus, paymentMethod, invoiceNumber, createdBy: req.user._id
    });
    res.status(201).json({ message: 'Billing entry created', billing });
  } catch (error) {
    next(error);
  }
};

// Get all billings (with filters)
exports.getBillings = async (req, res, next) => {
  try {
    const { patient, paymentStatus } = req.query;
    const query = {};
    if (patient) query.patient = patient;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    const billings = await Billing.find(query)
      .populate('patient', 'fullName patientId')
      .populate('appointment')
      .sort({ createdAt: -1 });
    res.json(billings);
  } catch (error) {
    next(error);
  }
};

// Get billing by ID
exports.getBillingById = async (req, res, next) => {
  try {
    const billing = await Billing.findById(req.params.id)
      .populate('patient', 'fullName patientId')
      .populate('appointment');
    if (!billing) return res.status(404).json({ message: 'Billing not found' });
    res.json(billing);
  } catch (error) {
    next(error);
  }
};

// Update billing
exports.updateBilling = async (req, res, next) => {
  try {
    const billing = await Billing.findById(req.params.id);
    if (!billing) return res.status(404).json({ message: 'Billing not found' });
    Object.assign(billing, req.body);
    await billing.save();
    res.json({ message: 'Billing updated', billing });
  } catch (error) {
    next(error);
  }
};

// Delete billing
exports.deleteBilling = async (req, res, next) => {
  try {
    const billing = await Billing.findById(req.params.id);
    if (!billing) return res.status(404).json({ message: 'Billing not found' });
    await billing.remove();
    res.json({ message: 'Billing deleted' });
  } catch (error) {
    next(error);
  }
};
