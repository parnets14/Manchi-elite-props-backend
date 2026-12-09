const Enquiry = require('../models/Enquiry');
const { sendEnquiryMail } = require('../utils/mailer');

// POST /api/enquiries  — public (contact form)
const createEnquiry = async (req, res, next) => {
  try {
    const doc = await Enquiry.create(req.body);
    sendEnquiryMail(doc); // fire and forget, errors are logged inside
    res.status(201).json({ success: true, message: 'Enquiry submitted successfully', data: doc });
  } catch (err) { next(err); }
};

// GET /api/enquiries  (protected)
const getEnquiries = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const data = await Enquiry.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (err) { next(err); }
};

// PATCH /api/enquiries/:id/status  (protected)
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const doc = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!doc) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// DELETE /api/enquiries/:id  (protected)
const deleteEnquiry = async (req, res, next) => {
  try {
    const doc = await Enquiry.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, message: 'Enquiry deleted' });
  } catch (err) { next(err); }
};

module.exports = { createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry };
