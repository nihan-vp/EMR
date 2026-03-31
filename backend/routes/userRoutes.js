const express = require('express');
const userController = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const multer = require('multer');
const router = express.Router();

// Multer setup for profile image
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Admin routes
router.get('/', protect, adminOnly, userController.getAllUsers);
router.get('/:id', protect, adminOnly, userController.getUserById);
router.put('/:id', protect, adminOnly, userController.updateUser);
router.patch('/:id/toggle', protect, adminOnly, userController.toggleUserStatus);

// Self routes
router.get('/profile/me', protect, userController.getProfile);
router.put('/profile/me', protect, upload.single('profileImage'), userController.updateProfile);
router.post('/change-password', protect, userController.changePassword);
router.post('/forgot-password', userController.forgotPassword);

module.exports = router;
