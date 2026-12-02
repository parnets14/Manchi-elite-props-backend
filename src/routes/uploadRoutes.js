const express = require('express');
const { uploadFile, deleteFile } = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const upload    = require('../middleware/upload');

const router = express.Router();

router.post('/',   protect, upload.single('file'), uploadFile);
router.delete('/', protect, deleteFile);

module.exports = router;
