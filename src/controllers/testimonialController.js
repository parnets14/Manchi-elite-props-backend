const Testimonial = require('../models/Testimonial');

const getTestimonials = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const data = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (err) { next(err); }
};

const getTestimonial = async (req, res, next) => {
  try {
    const doc = await Testimonial.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

const createTestimonial = async (req, res, next) => {
  try {
    const doc = await Testimonial.create(req.body);
    res.status(201).json({ success: true, data: doc });
  } catch (err) { next(err); }
};

const updateTestimonial = async (req, res, next) => {
  try {
    const doc = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!doc) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

const deleteTestimonial = async (req, res, next) => {
  try {
    const doc = await Testimonial.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (err) { next(err); }
};

module.exports = { getTestimonials, getTestimonial, createTestimonial, updateTestimonial, deleteTestimonial };
