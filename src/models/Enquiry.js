const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true },
    phone:   { type: String, required: true, trim: true },
    email:   { type: String, trim: true, lowercase: true },
    type:    { type: String, trim: true },
    budget:  { type: String, trim: true },
    city:    { type: String, trim: true },
    message: { type: String, trim: true },
    status:  { type: String, enum: ['New', 'Contacted', 'Closed'], default: 'New' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
