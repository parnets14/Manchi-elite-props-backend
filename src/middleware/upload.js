const multer = require('multer');
const path   = require('path');
const { getBucket } = require('../utils/gridfs');

const MAX_MB = parseInt(process.env.MAX_FILE_SIZE_MB || '10', 10);
const MAX_VIDEO_MB = parseInt(process.env.MAX_VIDEO_SIZE_MB || '100', 10);

// Allowed MIME types
const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg', 'image/jpg', 'image/png', 'image/gif',
  'image/webp', 'image/svg+xml', 'image/bmp',
]);
const ALLOWED_VIDEO_MIME = new Set([
  'video/mp4', 'video/webm', 'video/ogg',
  'video/quicktime', 'video/x-msvideo',
]);

const isAllowedImage = (mime) => ALLOWED_IMAGE_MIME.has(mime);
const isAllowedVideo = (mime) => ALLOWED_VIDEO_MIME.has(mime);
const isAllowedDoc   = (mime) => mime === 'application/pdf';

const folderFor = (mime) =>
  isAllowedVideo(mime) ? 'videos' : isAllowedDoc(mime) ? 'docs' : 'images';

const MIME_EXT = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/gif': '.gif',
  'image/webp': '.webp', 'video/mp4': '.mp4', 'video/webm': '.webm',
  'video/quicktime': '.mov', 'application/pdf': '.pdf',
};

// Custom multer storage engine. Uploaded files are streamed into MongoDB (GridFS)
// instead of the local disk, so they survive restarts and redeploys on hosts with
// a temporary disk (e.g. Render). Files are stored as "<folder>/<filename>" and
// served from /uploads/<folder>/<filename> (see app.js).
const storage = {
  _handleFile(req, file, cb) {
    const folder = folderFor(file.mimetype);
    // Preserve original extension; fall back to mime-based extension
    const ext = path.extname(file.originalname).toLowerCase() || MIME_EXT[file.mimetype] || '';
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;

    const out = getBucket().openUploadStream(`${folder}/${filename}`, {
      metadata: { folder, contentType: file.mimetype, originalName: file.originalname },
    });
    // Images and docs keep the smaller limit; only videos may use the larger one\n    if (!isAllowedVideo(file.mimetype)) {\n      let bytes = 0;\n      file.stream.on('data', (chunk) => {\n        bytes += chunk.length;\n        if (bytes > MAX_MB * 1024 * 1024) {\n          file.stream.unpipe(out);\n          out.destroy(new multer.MulterError('LIMIT_FILE_SIZE'));\n        }\n      });\n    }\n    file.stream.pipe(out);
    out.on('error', cb);
    out.on('finish', () => cb(null, { folder, filename, size: out.length, gridId: out.id }));
  },
  _removeFile(req, file, cb) {
    if (!file.gridId) return cb(null);
    getBucket().delete(file.gridId).then(() => cb(null), () => cb(null));
  },
};

const fileFilter = (req, file, cb) => {
  if (isAllowedImage(file.mimetype) || isAllowedVideo(file.mimetype) || isAllowedDoc(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE',
      `"${file.mimetype}" is not allowed. Use JPG, PNG, WebP, GIF, MP4, WebM, MOV or PDF.`
    ));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: Math.max(MAX_MB, MAX_VIDEO_MB) * 1024 * 1024 },
});

module.exports = upload;
