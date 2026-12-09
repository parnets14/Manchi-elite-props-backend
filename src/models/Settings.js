const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema(
  {
    q: { type: String, required: true },
    a: { type: String, required: true },
  },
  { _id: true }
);

const bulletSchema = new mongoose.Schema(
  { text: { type: String, default: '' } },
  { _id: true }
);

// Singleton settings document — key: 'site'
const settingsSchema = new mongoose.Schema(
  {
    key:      { type: String, default: 'site', unique: true },
    // General
    siteName: { type: String, default: '' },
    tagline:  { type: String, default: '' },
    address:  { type: String, default: '' },
    phone:    { type: String, default: '' },
    email:    { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    // Multiple contact points (first entry is the primary one, mirrored to phone/email)
    phones: {
      type: [{ label: { type: String, trim: true, default: '' }, value: { type: String, trim: true, default: '' } }],
      default: [],
    },
    emails: {
      type: [{ label: { type: String, trim: true, default: '' }, value: { type: String, trim: true, lowercase: true, default: '' } }],
      default: [],
    },
    // Contact page extras
    contactPhone:    { type: String, default: '' },
    contactEmail:    { type: String, default: '' },
    contactWhatsapp: { type: String, default: '' },
    contactAddress:  { type: String, default: '' },
    city:            { type: String, default: '' },
    branch:          { type: String, default: '' },
    hours:           { type: String, default: '' },
    mapEmbed:        { type: String, default: '' },
    directions:      { type: String, default: '' },
    faqs:            [faqSchema],
    // About Us section (Home page)
    aboutLabel:      { type: String, default: 'Who We Are' },
    aboutHeading1:   { type: String, default: "Bangalore's Most Trusted" },
    aboutHeadingGold:{ type: String, default: 'Real Estate Partner' },
    aboutPara1:      { type: String, default: '' },
    aboutPara2:      { type: String, default: '' },
    aboutBadgeNum:   { type: String, default: '15+' },
    aboutBadgeText:  { type: String, default: 'Years of Excellence' },
    aboutImg:        { type: String, default: '' },
    aboutBullets:    [bulletSchema],
    aboutCta1:       { type: String, default: 'Discover Our Story' },
    aboutCta2:       { type: String, default: 'Talk to an Expert' },
    // Services section (Home page)
    servicesLabel:       { type: String, default: 'What We Offer' },
    servicesHeading:     { type: String, default: 'Our' },
    servicesHeadingGold: { type: String, default: 'Services' },
    services: {
      type: [{
        icon:  { type: String, trim: true, default: 'home' },
        title: { type: String, trim: true, default: '' },
        desc:  { type: String, trim: true, default: '' },
      }],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
