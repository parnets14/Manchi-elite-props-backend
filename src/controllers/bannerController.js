const Banner = require('../models/Banner');

const DEFAULT_BANNER = {
  key:         'home',
  badge:       'Channel Partners · Promoters · Real Estate',
  heading1:    'Discover Your',
  headingGold: 'Elite Property',
  heading2:    'in Bangalore',
  subtext:     'Manchi Elite Props connects you with premium residential and commercial properties, backed by 15+ years of trusted expertise.',
  cta1Label:   'Explore Projects',
  cta2Label:   'Book Free Consultation',
  bgImage:     'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=90',
  overlayFrom: '#0a0a0a',
  overlayVia:  '#0d0d0d',
  overlayTo:   '#1a1200',
};

// GET /api/banner
const getBanner = async (req, res, next) => {
  try {
    let doc = await Banner.findOne({ key: 'home' });
    if (!doc) doc = await Banner.create(DEFAULT_BANNER);
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// PUT /api/banner  (protected)
const updateBanner = async (req, res, next) => {
  try {
    const doc = await Banner.findOneAndUpdate(
      { key: 'home' },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// POST /api/banner/upload  (protected) — saves uploaded file path into bgImage
const uploadBannerMedia = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

    const isVideo = req.file.destination.includes(`${require('path').sep}videos`);
    const fileUrl = `/uploads/${isVideo ? 'videos' : 'images'}/${req.file.filename}`;
    const doc = await Banner.findOneAndUpdate(
      { key: 'home' },
      { $set: { bgImage: fileUrl } },
      { new: true, upsert: true }
    );
    res.json({ success: true, url: fileUrl, data: doc });
  } catch (err) { next(err); }
};

module.exports = { getBanner, updateBanner, uploadBannerMedia };
