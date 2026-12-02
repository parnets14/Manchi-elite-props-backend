const express = require('express');
const {
  getSettings, updateSettings, addFaq, updateFaq, deleteFaq,
  addBullet, deleteBullet,
} = require('../controllers/settingsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Settings (singleton)
router.get('/',  getSettings);
router.put('/',  protect, updateSettings);

// FAQs
router.post('/faqs',           protect, addFaq);
router.put('/faqs/:faqId',     protect, updateFaq);
router.delete('/faqs/:faqId',  protect, deleteFaq);

// About bullets
router.post('/bullets',              protect, addBullet);
router.delete('/bullets/:bulletId',  protect, deleteBullet);

module.exports = router;
