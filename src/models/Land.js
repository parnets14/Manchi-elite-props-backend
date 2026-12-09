const mongoose = require('mongoose');

const LAND_TYPES = ['Residential Plot', 'Commercial Plot', 'Agricultural Land', 'Farm Land', 'Industrial Land', 'Layout / Site', 'Villa Land'];
const AREA_UNITS = ['Sq.ft', 'Sq.yd', 'Sq.m', 'Guntas', 'Acres', 'Cents'];
const FACINGS    = ['', 'East', 'West', 'North', 'South', 'North-East', 'North-West', 'South-East', 'South-West'];
const STATUSES   = ['Available', 'Reserved', 'Sold'];

// Land plots / parcels that the company has for sale (managed from the admin panel)
const landSchema = new mongoose.Schema(
  {
    title:    { type: String, required: true, trim: true, maxlength: 150 },   // e.g. "40x60 BDA approved plot near Devanahalli"
    landType: { type: String, required: true, enum: LAND_TYPES },
    status:   { type: String, enum: STATUSES, default: 'Available' },
    featured: { type: Boolean, default: false },
    published:{ type: Boolean, default: true },                               // false = hidden from the website

    // Location
    location: { type: String, required: true, trim: true, maxlength: 300 },
    locality: { type: String, trim: true, maxlength: 120, default: '' },
    city:     { type: String, required: true, trim: true, maxlength: 80 },
    pincode:  { type: String, trim: true, maxlength: 10, default: '' },
    mapLink:  { type: String, trim: true, maxlength: 600, default: '' },
    landmark: { type: String, trim: true, maxlength: 150, default: '' },

    // Size
    landArea:   { type: Number, required: true, min: 0 },
    areaUnit:   { type: String, enum: AREA_UNITS, default: 'Sq.ft' },
    dimensions: { type: String, trim: true, maxlength: 60, default: '' },     // e.g. 40 x 60
    facing:     { type: String, enum: FACINGS, default: '' },
    roadWidth:  { type: String, trim: true, maxlength: 40, default: '' },

    // Price (free text so "2.5 Cr", "On request" etc. all work)
    price:           { type: String, required: true, trim: true, maxlength: 60 },
    pricePerUnit:    { type: String, trim: true, maxlength: 60, default: '' }, // e.g. 4,500 / sq.ft
    priceNegotiable: { type: Boolean, default: false },

    // Legal
    approval:  { type: String, trim: true, maxlength: 80, default: '' },      // BDA, BMRDA, DTCP, RERA...
    khataType: { type: String, trim: true, maxlength: 60, default: '' },
    documents: { type: [String], default: [] },

    description: { type: String, trim: true, maxlength: 4000, default: '' },
    highlights:  { type: [String], default: [] },
    nearby: {
      type: [{ place: { type: String, trim: true }, distance: { type: String, trim: true } }],
      default: [],
    },

    img:     { type: String, default: '' },
    gallery: { type: [String], default: [] },   // photos and videos
  },
  { timestamps: true }
);

const Land = mongoose.model('Land', landSchema);
Land.LAND_TYPES = LAND_TYPES;
module.exports = Land;
