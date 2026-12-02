const Blog = require('../models/Blog');

const getBlogs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status)      filter.status      = req.query.status;
    if (req.query.categoryKey) filter.categoryKey = req.query.categoryKey;
    if (req.query.featured)    filter.featured    = req.query.featured === 'true';
    const data = await Blog.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (err) { next(err); }
};

const getBlog = async (req, res, next) => {
  try {
    const doc = await Blog.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Blog not found' });
    // Only increment views on public (non-admin) fetch
    if (req.query.admin !== 'true') {
      doc.views = (doc.views || 0) + 1;
      await doc.save();
    }
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

const createBlog = async (req, res, next) => {
  try {
    const doc = await Blog.create(req.body);
    res.status(201).json({ success: true, data: doc });
  } catch (err) { next(err); }
};

const updateBlog = async (req, res, next) => {
  try {
    const doc = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!doc) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

const deleteBlog = async (req, res, next) => {
  try {
    const doc = await Blog.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) { next(err); }
};

module.exports = { getBlogs, getBlog, createBlog, updateBlog, deleteBlog };
