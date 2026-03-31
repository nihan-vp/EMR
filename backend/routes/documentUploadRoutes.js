const express = require('express');
const documentUploadController = require('../controllers/documentUploadController');
const { protect } = require('../middleware/authMiddleware');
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

router.post('/', protect, upload.single('file'), documentUploadController.uploadDocument);
router.get('/', protect, documentUploadController.getDocuments);
router.get('/:id/download', protect, documentUploadController.downloadDocument);
router.delete('/:id', protect, documentUploadController.deleteDocument);

module.exports = router;
