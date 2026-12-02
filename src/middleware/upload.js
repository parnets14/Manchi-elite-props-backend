const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

const MAX_MB = parseInt(process.env.MAX_FILE_SIZE_MB || '10', 10);

// Absolute paths — works regardless of CWD
const UPLOAD_ROOT = path.join(__dirname, '../../uploads');
const IMAGE_DIR   = path.join(UPLOAD_ROOT, 'images');
const VIDEO_DIR   = path.join(UPLOAD_ROOT, 'videos');
const DOC_DIR     = path.join(UPLOAD_ROOT, 'docs');

// Ensure directories exist at startup
[IMAGE_DIR, VIDEO_DIR, DOC_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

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

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, isAllowedVideo(file.mimetype) ? VIDEO_DIR : isAllowedDoc(file.mimetype) ? DOC_DIR : IMAGE_DIR);
  },
  filename(req, file, cb) {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    // Preserve original extension; fall back to mime-based extension
    let ext = path.extname(file.originalname).toLowerCase();
    if (!ext) {
      const mimeExt = {
        'image/jpeg': '.jpg', 'image/png': '.png', 'image/gif': '.gif',
        'image/webp': '.webp', 'video/mp4': '.mp4', 'video/webm': '.webm',
        'video/quicktime': '.mov', 'application/pdf': '.pdf',
      };
      ext = mimeExt[file.mimetype] || '';
    }
    cb(null, `${unique}${ext}`);
  },
});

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
  limits: { fileSize: MAX_MB * 1024 * 1024 },
});

module.exports = upload;
