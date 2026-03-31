const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Get all users (Admin only)
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Get user by ID
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Update user (Admin only)
exports.updateUser = async (req, res, next) => {
  try {
    const { fullName, email, phone, role, department, status } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.fullName = fullName || user.fullName;
    user.email = email || user.email;
    user.phone = phone || user.phone;
    user.role = role || user.role;
    user.department = department || user.department;
    user.status = status || user.status;
    await user.save();
    res.json({ message: 'User updated', user: { ...user._doc, password: undefined } });
  } catch (error) {
    next(error);
  }
};

// Change password (self)
exports.changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Old password incorrect' });
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    next(error);
  }
};

// Activate/Deactivate user (Admin only)
exports.toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.status = user.status === 'active' ? 'inactive' : 'active';
    await user.save();
    res.json({ message: `User ${user.status}` });
  } catch (error) {
    next(error);
  }
};

// User profile (self)
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Update profile (self)
exports.updateProfile = async (req, res, next) => {
  try {
    const { fullName, phone, department } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.fullName = fullName || user.fullName;
    user.phone = phone || user.phone;
    user.department = department || user.department;
    if (req.file) user.profileImage = req.file.path;
    await user.save();
    res.json({ message: 'Profile updated', user: { ...user._doc, password: undefined } });
  } catch (error) {
    next(error);
  }
};

// Forgot password placeholder
exports.forgotPassword = (req, res) => {
  res.json({ message: 'Forgot password flow coming soon.' });
};
