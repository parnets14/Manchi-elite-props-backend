const express = require('express');
const { getBanner, updateBanner, uploadBannerMedia } = require('../controllers/bannerController');
const { protect } = require('../middleware/auth');
const upload    = require('../middleware/upload');

const router = express.Router();

router.get('/',             getBanner);
router.put('/',  protect,   updateBanner);
router.post('/upload', protect, upload.single('file'), uploadBannerMedia);

module.exports = router;
