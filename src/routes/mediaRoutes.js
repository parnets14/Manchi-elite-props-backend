const express = require('express');
const { getBucket, findByName } = require('../utils/gridfs');

const router = express.Router();

const FOLDERS = new Set(['images', 'videos', 'docs']);

// GET /uploads/:folder/:filename — streams a file stored in MongoDB (GridFS).
// Supports Range requests so videos can seek.
router.get('/:folder/:filename', async (req, res, next) => {
  try {
    const { folder, filename } = req.params;
    if (!FOLDERS.has(folder)) return next();

    const file = await findByName(`${folder}/${filename}`);
    if (!file) return next();

    res.set({
      'Content-Type':  file.metadata?.contentType || file.contentType || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable',
    });

    const range = req.headers.range;
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range);
    let start = 0;
    let end   = file.length - 1;

    if (m && (m[1] || m[2])) {
      if (m[1]) {
        start = parseInt(m[1], 10);
        if (m[2]) end = Math.min(parseInt(m[2], 10), end);
      } else {
        start = Math.max(file.length - parseInt(m[2], 10), 0); // suffix range
      }
      if (start > end || start >= file.length) {
        res.set('Content-Range', `bytes */${file.length}`);
        return res.status(416).end();
      }
      res.status(206).set({
        'Content-Range':  `bytes ${start}-${end}/${file.length}`,
        'Content-Length': end - start + 1,
      });
    } else {
      res.set('Content-Length', file.length);
    }

    if (file.length === 0) return res.end();

    const stream = getBucket().openDownloadStream(file._id, { start, end: end + 1 });
    stream.on('error', next);
    stream.pipe(res);
  } catch (err) { next(err); }
});

module.exports = router;
