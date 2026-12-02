const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    category:    { type: String, trim: true },
    categoryKey: { type: String, trim: true },
    author:      { type: String, trim: true },
    authorRole:  { type: String, trim: true },
    status:      { type: String, enum: ['Published', 'Draft'], default: 'Draft' },
    views:       { type: Number, default: 0 },
    readTime:    { type: String, trim: true },
    featured:    { type: Boolean, default: false },
    img:         { type: String, default: '' },
    excerpt:     { type: String, default: '' },
    tags:        [{ type: String }],
    content:     { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);
