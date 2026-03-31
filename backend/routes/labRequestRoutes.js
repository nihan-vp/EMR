const express = require('express');
const labRequestController = require('../controllers/labRequestController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const multer = require('multer');
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.post('/', protect, authorizeRoles('Admin', 'Doctor'), labRequestController.createLabRequest);
router.get('/', protect, labRequestController.getLabRequests);
router.get('/:id', protect, labRequestController.getLabRequestById);
router.put('/:id', protect, authorizeRoles('Admin', 'Lab Technician'), upload.single('reportFile'), labRequestController.updateLabRequest);
router.delete('/:id', protect, authorizeRoles('Admin'), labRequestController.deleteLabRequest);

module.exports = router;
