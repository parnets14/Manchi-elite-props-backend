const express = require('express');
const {
  getTestimonials, getTestimonial, createTestimonial, updateTestimonial, deleteTestimonial,
} = require('../controllers/testimonialController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/',      getTestimonials);
router.get('/:id',   getTestimonial);
router.post('/',     protect, createTestimonial);
router.put('/:id',   protect, updateTestimonial);
router.delete('/:id',protect, deleteTestimonial);

module.exports = router;
