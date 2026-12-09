const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    type:     { type: String, required: true, trim: true },   // free text, e.g. "Apartment", "Golf Villas"
    category: { type: String, required: true, enum: ['apartment', 'villa', 'commercial', 'plot'] },
    location: { type: String, required: true, trim: true },
    zone: {
      type: String,
      enum: ['', 'East', 'North', 'South', 'Central', 'West'],
      default: '',
    },
    price:    { type: String, required: true, trim: true },
    area:     { type: String, trim: true },
    bedrooms: { type: String, trim: true },
    status: {
      type: String,
      enum: ['Ongoing', 'New Launch', 'Ready to Move', 'Available', 'Upcoming'],
      default: 'Ongoing',
    },
    // Listing details (all optional, shown on the Projects page cards)
    rera:         { type: String, trim: true, default: '' },
    possession:   { type: String, trim: true, default: '' },
    units:        { type: String, trim: true, default: '' },
    totalArea:    { type: String, trim: true, default: '' },
    pricePerSqft: { type: String, trim: true, default: '' },
    towers:       { type: String, trim: true, default: '' },
    availability: { type: String, trim: true, default: '' },
    landmark:     { type: String, trim: true, default: '' },
    approval:     { type: String, trim: true, default: '' },
    katha:        { type: String, trim: true, default: '' },
    highlights:   { type: [String], default: [] },
    configs: {
      type: [{
        bhk:       { type: String, trim: true },
        price:     { type: String, trim: true },
        size:      { type: String, trim: true },
        bathrooms: { type: String, trim: true, default: '' },
        balconies: { type: String, trim: true, default: '' },
        img:       { type: String, trim: true, default: '' },   // floor plan image
      }],
      default: [],
    },
    // Exact map location (Google Maps link or embed code), optional
    mapLink: { type: String, trim: true, default: '' },
    // Project details page (all optional)
    developer:   { type: String, trim: true, default: '' },
    about:       { type: String, default: '' },
    whyConsider: { type: [String], default: [] },
    amenities:   { type: [String], default: [] },
    nearby: {
      type: [{ place: { type: String, trim: true }, distance: { type: String, trim: true } }],
      default: [],
    },
    gallery:    { type: [String], default: [] },
    floorPlans: {
      type: [{ title: { type: String, trim: true }, img: { type: String, trim: true } }],
      default: [],
    },
    video:    { type: String, trim: true, default: '' },
    tag:      { type: String, trim: true, default: '' },   // e.g. "Township Project"
    builderLogo: { type: String, trim: true, default: '' },
    brochure: { type: String, trim: true, default: '' },   // PDF url
    featured: { type: Boolean, default: false },
    homePriority: { type: Number, default: 0, min: 0 },   // 1 = first on the home page, 0 = no preference
    img:      { type: String, default: '' },
    desc:     { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
