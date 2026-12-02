const path = require('path');
const fs   = require('fs');

// POST /api/upload  (protected)
// General-purpose file upload — returns the public URL
const uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const folder = path.basename(req.file.destination); // images | videos | docs
  const url    = `/uploads/${folder}/${req.file.filename}`;

  res.json({
    success: true,
    url,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size:     req.file.size,
  });
};

// DELETE /api/upload  (protected) — body: { url: '/uploads/images/...' }
const deleteFile = (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ success: false, message: 'url is required' });

  // Prevent path traversal
  const filename = path.basename(url);
  const folder   = url.includes('/videos/') ? 'videos' : url.includes('/docs/') ? 'docs' : 'images';
  const filePath = path.join(__dirname, '../../uploads', folder, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ success: false, message: 'File not found' });
  }

  fs.unlinkSync(filePath);
  res.json({ success: true, message: 'File deleted' });
};

module.exports = { uploadFile, deleteFile };
