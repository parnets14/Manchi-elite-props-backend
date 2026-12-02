const mongoose = require('mongoose');

// Only one banner document exists (singleton) — identified by key: 'home'
const bannerSchema = new mongoose.Schema(
  {
    key:         { type: String, default: 'home', unique: true },
    badge:       { type: String, default: '' },
    heading1:    { type: String, default: '' },
    headingGold: { type: String, default: '' },
    heading2:    { type: String, default: '' },
    subtext:     { type: String, default: '' },
    cta1Label:   { type: String, default: '' },
    cta2Label:   { type: String, default: '' },
    bgImage:     { type: String, default: '' },   // URL or /uploads/... path
    overlayFrom: { type: String, default: '#0a0a0a' },
    overlayVia:  { type: String, default: '#0d0d0d' },
    overlayTo:   { type: String, default: '#1a1200' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Banner', bannerSchema);
