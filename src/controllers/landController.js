const Land = require('../models/Land');

// GET /api/lands
// Public: only published lands. Admins (?admin=true with a valid token via protect) use /admin/all.
const getLands = async (req, res, next) => {
  try {
    const filter = { published: true };
    if (req.query.landType) filter.landType = req.query.landType;
    if (req.query.status)   filter.status   = req.query.status;
    const data = await Land.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (err) { next(err); }
};

// GET /api/lands/admin/all  (protected) - includes hidden lands
const getAllLandsAdmin = async (req, res, next) => {
  try {
    const data = await Land.find().sort({ createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (err) { next(err); }
};

// GET /api/lands/:id
const getLand = async (req, res, next) => {
  try {
    const land = await Land.findById(req.params.id);
    if (!land || !land.published) return res.status(404).json({ success: false, message: 'Land not found' });
    res.json({ success: true, data: land });
  } catch (err) { next(err); }
};

// POST /api/lands  (protected)
const createLand = async (req, res, next) => {
  try {
    const land = await Land.create(req.body);
    res.status(201).json({ success: true, data: land });
  } catch (err) { next(err); }
};

// PUT /api/lands/:id  (protected)
const updateLand = async (req, res, next) => {
  try {
    const land = await Land.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!land) return res.status(404).json({ success: false, message: 'Land not found' });
    res.json({ success: true, data: land });
  } catch (err) { next(err); }
};

// DELETE /api/lands/:id  (protected)
const deleteLand = async (req, res, next) => {
  try {
    const land = await Land.findByIdAndDelete(req.params.id);
    if (!land) return res.status(404).json({ success: false, message: 'Land not found' });
    res.json({ success: true, message: 'Land deleted' });
  } catch (err) { next(err); }
};

module.exports = { getLands, getAllLandsAdmin, getLand, createLand, updateLand, deleteLand };
