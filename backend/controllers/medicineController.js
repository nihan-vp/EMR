const Medicine = require('../models/Medicine');

// Add medicine
exports.createMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.create(req.body);
    res.status(201).json({ message: 'Medicine added', medicine });
  } catch (error) {
    next(error);
  }
};

// Get all medicines (with low stock/expired filters)
exports.getMedicines = async (req, res, next) => {
  try {
    const { lowStock, expired } = req.query;
    let query = {};
    if (lowStock === 'true') query.stock = { $lte: 10 };
    if (expired === 'true') query.expiryDate = { $lte: new Date() };
    const medicines = await Medicine.find(query).sort({ medicineName: 1 });
    res.json(medicines);
  } catch (error) {
    next(error);
  }
};

// Get medicine by ID
exports.getMedicineById = async (req, res, next) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
    res.json(medicine);
  } catch (error) {
    next(error);
  }
};

// Update medicine
exports.updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
    Object.assign(medicine, req.body);
    await medicine.save();
    res.json({ message: 'Medicine updated', medicine });
  } catch (error) {
    next(error);
  }
};

// Delete medicine
exports.deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
    await medicine.remove();
    res.json({ message: 'Medicine deleted' });
  } catch (error) {
    next(error);
  }
};
