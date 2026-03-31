const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  genericName: { type: String },
  category: { type: String },
  stock: { type: Number, default: 0 },
  unit: { type: String },
  manufacturer: { type: String },
  expiryDate: { type: Date },
  price: { type: Number },
  reorderLevel: { type: Number, default: 10 }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
