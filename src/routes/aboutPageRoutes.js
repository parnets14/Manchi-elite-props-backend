const express = require('express');
const { getAboutPage, updateAboutPage, resetAboutPage } = require('../controllers/aboutPageController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/',        getAboutPage);
router.put('/',        protect, updateAboutPage);
router.post('/reset',  protect, resetAboutPage);

module.exports = router;
