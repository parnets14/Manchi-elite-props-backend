const Settings = require('../models/Settings');

const DEFAULT_SETTINGS = {
  key:             'site',
  siteName:        'Manchi Elite Props',
  tagline:         'Channel Partners • Promoters • Real Estate',
  address:         '3rd Floor, MEP Tower, Gachibowli, Bangalore',
  phone:           '+91 98765 43210',
  email:           'info@manchieliteprops.com',
  whatsapp:        '+91 98765 43210',
  contactPhone:    '+91 98765 43212',
  contactEmail:    'bangalore@manchieliteprops.com',
  contactWhatsapp: '+91 98765 43212',
  contactAddress:  '5th Floor, Prestige Tower, MG Road, Bangalore – 560001',
  city:            'Bangalore',
  branch:          'MG Road Office',
  hours:           'Mon – Sat: 9:00 AM – 7:00 PM',
  mapEmbed:        '',
  directions:      '',
  faqs:            [],
  // About Us
  aboutLabel:       'Who We Are',
  aboutHeading1:    "Bangalore's Most Trusted",
  aboutHeadingGold: 'Real Estate Partner',
  aboutPara1:       'Manchi Elite Props (MEP) is a premier real estate channel partner and promoter based in Bangalore. With over 15 years of experience, we\'ve helped hundreds of families and investors find their perfect property with complete transparency and trust.',
  aboutPara2:       'Our team of 50+ certified advisors specialises in residential, commercial, and land investments — always putting your interests first at every step of the journey.',
  aboutBadgeNum:    '15+',
  aboutBadgeText:   'Years of Excellence',
  aboutImg:         'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=90',
  aboutBullets:     [
    { text: 'RERA verified projects — zero legal risk' },
    { text: 'Zero brokerage fees for buyers' },
    { text: 'End-to-end support: site visit to registration' },
    { text: 'Dedicated NRI desk with virtual tours' },
  ],
  aboutCta1: 'Discover Our Story',
  aboutCta2: 'Talk to an Expert',
};

// GET /api/settings
const getSettings = async (req, res, next) => {
  try {
    let doc = await Settings.findOne({ key: 'site' });
    if (!doc) doc = await Settings.create(DEFAULT_SETTINGS);
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// Fields the client must never overwrite
const SYSTEM_FIELDS = ['_id', 'id', 'key', 'createdAt', 'updatedAt', '__v'];

// PUT /api/settings  (protected)
const updateSettings = async (req, res, next) => {
  try {
    const update = { ...req.body };
    SYSTEM_FIELDS.forEach(f => delete update[f]);
    const doc = await Settings.findOneAndUpdate(
      { key: 'site' },
      { $set: update },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// POST /api/settings/faqs  (protected)
const addFaq = async (req, res, next) => {
  try {
    const doc = await Settings.findOneAndUpdate(
      { key: 'site' },
      { $push: { faqs: req.body } },
      { new: true, upsert: true }
    );
    res.status(201).json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// PUT /api/settings/faqs/:faqId  (protected)
const updateFaq = async (req, res, next) => {
  try {
    const doc = await Settings.findOneAndUpdate(
      { key: 'site', 'faqs._id': req.params.faqId },
      { $set: { 'faqs.$.q': req.body.q, 'faqs.$.a': req.body.a } },
      { new: true }
    );
    if (!doc) return res.status(404).json({ success: false, message: 'FAQ not found' });
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// DELETE /api/settings/faqs/:faqId  (protected)
const deleteFaq = async (req, res, next) => {
  try {
    const doc = await Settings.findOneAndUpdate(
      { key: 'site' },
      { $pull: { faqs: { _id: req.params.faqId } } },
      { new: true }
    );
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// POST /api/settings/bullets  (protected)
const addBullet = async (req, res, next) => {
  try {
    const doc = await Settings.findOneAndUpdate(
      { key: 'site' },
      { $push: { aboutBullets: { text: req.body.text } } },
      { new: true, upsert: true }
    );
    res.status(201).json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// DELETE /api/settings/bullets/:bulletId  (protected)
const deleteBullet = async (req, res, next) => {
  try {
    const doc = await Settings.findOneAndUpdate(
      { key: 'site' },
      { $pull: { aboutBullets: { _id: req.params.bulletId } } },
      { new: true }
    );
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

module.exports = { getSettings, updateSettings, addFaq, updateFaq, deleteFaq, addBullet, deleteBullet };
