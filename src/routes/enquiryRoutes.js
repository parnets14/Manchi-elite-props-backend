const express = require('express');
const {
  createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry,
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/',               createEnquiry);           // public — contact form
router.get('/',   protect,     getEnquiries);
router.patch('/:id/status', protect, updateEnquiryStatus);
router.delete('/:id', protect, deleteEnquiry);

module.exports = router;
