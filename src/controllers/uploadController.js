const path = require('path');
const fs   = require('fs');
const { deleteByName } = require('../utils/gridfs');

// POST /api/upload  (protected)
// General-purpose file upload — returns the public URL
const uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const url = `/uploads/${req.file.folder}/${req.file.filename}`; // folder: images | videos | docs

  res.json({
    success: true,
    url,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size:     req.file.size,
  });
};

// DELETE /api/upload  (protected) — body: { url: '/uploads/images/...' }
const deleteFile = async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: 'url is required' });

    // Prevent path traversal
    const filename = path.basename(url);
    const folder   = url.includes('/videos/') ? 'videos' : url.includes('/docs/') ? 'docs' : 'images';

    let removed = await deleteByName(`${folder}/${filename}`);

    // Legacy files that were saved on disk before the move to MongoDB
    const legacyPath = path.join(__dirname, '../../uploads', folder, filename);
    if (fs.existsSync(legacyPath)) {
      fs.unlinkSync(legacyPath);
      removed = true;
    }

    if (!removed) {
      return res.status(404).json({ success: false, message: 'File not found' });
    }
    res.json({ success: true, message: 'File deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadFile, deleteFile };
