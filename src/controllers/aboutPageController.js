const AboutPage = require('../models/AboutPage');

// Seed content — matches what the About page showed before it became editable
const DEFAULT_ABOUT = {
  key: 'about',

  storyLabel:      'Our Journey',
  storyTitle:      '15 Years of',
  storyTitleGold:  'Excellence',
  storyText: [
    'Founded in 2009, Manchi Elite Props began with a simple yet powerful vision: to make premium real estate accessible, transparent, and stress-free for every buyer.',
    "Over 15 years we have grown into one of Bangalore's most trusted channel partners and promoters, with a portfolio spanning luxury apartments, villas, commercial spaces, and strategic land investments.",
    "Our team of 50+ certified advisors brings deep market knowledge, legal expertise, and a client-first approach — whether you're buying your first home or expanding your investment portfolio.",
  ].join('\n\n'),
  storyImage:      'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=700&q=80',
  storyBadgeValue: '₹500Cr+',
  storyBadgeText:  'In Successful Transactions',

  whyUs: [
    { icon: 'check',     title: 'RERA Verified Projects',   desc: 'Every project we list is RERA-registered and legally verified. Zero risk, full compliance — always.' },
    { icon: 'money',     title: 'Zero Brokerage to Buyers', desc: 'We earn through developer partnerships — buyers pay absolutely nothing extra for our service.' },
    { icon: 'home',      title: 'End-to-End Support',       desc: 'From site visit to registration, loan assistance to handover — we handle every step for you.' },
    { icon: 'groups',    title: 'Dedicated NRI Desk',       desc: 'Specialised team for NRI buyers — virtual tours, remote documentation, and POA assistance.' },
    { icon: 'chart',     title: 'Market Intelligence',      desc: 'Real-time data on price trends, rental yields, and upcoming corridors — so you always invest smart.' },
    { icon: 'heart',     title: 'Post-Sale Relationship',   desc: "Our relationship doesn't end at the transaction. Resale, rental, and portfolio management — we're always here." },
  ],

  team: [
    { name: 'Manchi Suresh', role: 'Founder & MD',       img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', bio: '15+ years in real estate with expertise in luxury residential and commercial segments.' },
    { name: 'Priya Reddy',   role: 'Head of Sales',      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', bio: 'Expert negotiator with 200+ successful property transactions across Bangalore.' },
    { name: 'Kiran Sharma',  role: 'Investment Advisor', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80', bio: 'Specialised in ROI-driven investment strategies for HNI and NRI clients.' },
    { name: 'Ananya Patel',  role: 'Legal & Compliance', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80', bio: 'RERA specialist ensuring every transaction is legally sound and fully compliant.' },
  ],

  locations: [
    { area: 'Whitefield',        type: 'IT Corridor' },
    { area: 'Electronic City',   type: 'Tech Hub' },
    { area: 'Outer Ring Road',   type: 'Commercial Zone' },
    { area: 'Sarjapur Road',     type: 'Premium Villas' },
    { area: 'Hebbal',            type: 'Residential' },
    { area: 'Yelahanka',         type: 'Affordable Homes' },
    { area: 'Devanahalli',       type: 'Emerging Zone' },
    { area: 'Hoskote',           type: 'Plotted Dev.' },
    { area: 'Kanakapura Road',   type: 'Luxury Villas' },
    { area: 'Bannerghatta Road', type: 'Metro Corridor' },
    { area: 'Thanisandra',       type: 'North Bangalore' },
    { area: 'Budigere Cross',    type: 'Township Zone' },
  ],
};

// Only these keys can be written through the API
const ALLOWED = Object.keys(DEFAULT_ABOUT).filter(k => k !== 'key');

// GET /api/about
const getAboutPage = async (req, res, next) => {
  try {
    let doc = await AboutPage.findOne({ key: 'about' });
    if (!doc) doc = await AboutPage.create(DEFAULT_ABOUT);
    // Documents created before 'Areas We Serve' was editable: seed the list once
    const raw = await AboutPage.collection.findOne({ key: 'about' }, { projection: { locations: 1 } });
    if (raw && raw.locations === undefined) {
      doc = await AboutPage.findOneAndUpdate({ key: 'about' }, { $set: { locations: DEFAULT_ABOUT.locations } }, { new: true });
    }
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// PUT /api/about  (protected) — partial update of any allowed field
const updateAboutPage = async (req, res, next) => {
  try {
    const patch = {};
    for (const k of ALLOWED) if (req.body[k] !== undefined) patch[k] = req.body[k];
    const doc = await AboutPage.findOneAndUpdate(
      { key: 'about' },
      { $set: patch },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

// POST /api/about/reset  (protected) — restore the seed content
const resetAboutPage = async (req, res, next) => {
  try {
    await AboutPage.deleteOne({ key: 'about' });
    const doc = await AboutPage.create(DEFAULT_ABOUT);
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

module.exports = { getAboutPage, updateAboutPage, resetAboutPage };
