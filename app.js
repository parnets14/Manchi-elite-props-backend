const path       = require('path');
// Load .env from this file's folder, not from wherever pm2 was started
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');

const errorHandler = require('./src/middleware/errorHandler');
const connectDB    = require('./src/config/db');

// ── Route imports ─────────────────────────────────────────────────────────────
const authRoutes        = require('./src/routes/authRoutes');
const projectRoutes     = require('./src/routes/projectRoutes');
const testimonialRoutes = require('./src/routes/testimonialRoutes');
const blogRoutes        = require('./src/routes/blogRoutes');
const enquiryRoutes     = require('./src/routes/enquiryRoutes');
const bannerRoutes      = require('./src/routes/bannerRoutes');
const settingsRoutes    = require('./src/routes/settingsRoutes');
const uploadRoutes      = require('./src/routes/uploadRoutes');
const aboutPageRoutes   = require('./src/routes/aboutPageRoutes');
const landRoutes        = require('./src/routes/landRoutes');
const mediaRoutes       = require('./src/routes/mediaRoutes');

const app = express();

// Behind a reverse proxy on the host; needed so express-rate-limit reads the
// client IP from X-Forwarded-For.
app.set('trust proxy', 1);

// ── Security headers ──────────────────────────────────────────────────────────
// Site is served over plain HTTP, so don't force HTTPS upgrades or send
// headers that browsers ignore on untrusted origins. Remove these overrides
// once a valid SSL certificate is installed.
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  crossOriginOpenerPolicy:   false,
  originAgentCluster:        false,
  hsts:                      false,
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      'upgrade-insecure-requests': null,
      'img-src': ["'self'", 'data:', 'blob:', 'https:', 'http:'],
    },
  },
}));

// ── CORS ──────────────────────────────────────────────────────────────────────
app.use(cors({
  origin:      process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// ── Rate limiting ─────────────────────────────────────────────────────────────
// Auth: strict — 30 attempts per 15 min per IP
app.use('/api/auth', rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      30,
  message:  'Too many login attempts. Try again in 15 minutes.',
  standardHeaders: true,
  legacyHeaders:   false,
}));

// General API: generous in dev, tighter in production
const isProduction = process.env.NODE_ENV === 'production';
app.use('/api', rateLimit({
  windowMs: 10 * 60 * 1000,
  max:      isProduction ? 500 : 5000,   // 5000/10min in dev — effectively no limit
  standardHeaders: true,
  legacyHeaders:   false,
  skip: (req) => req.path.startsWith('/auth'), // auth has its own limiter above
}));

// ── Body parsers ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// ── Logging ───────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ── Static files (uploaded media) ─────────────────────────────────────────────
// Legacy files on local disk first, then files stored in MongoDB (GridFS)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/uploads', mediaRoutes);

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    success: true,
    message: 'MEP API is running',
    env:     process.env.NODE_ENV,
    port:    PORT,
    node:    process.version,
    db:      states[require('mongoose').connection.readyState] || 'unknown',
    dbError: connectDB.lastError,
    mongoUriSet: Boolean(process.env.MONGO_URI),
  });
});

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api/auth',         authRoutes);
app.use('/api/projects',     projectRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/blogs',        blogRoutes);
app.use('/api/enquiries',    enquiryRoutes);
app.use('/api/banner',       bannerRoutes);
app.use('/api/settings',     settingsRoutes);
app.use('/api/upload',       uploadRoutes);
app.use('/api/about',        aboutPageRoutes);
app.use('/api/lands',        landRoutes);

// ── Frontend build (Backend/build) ────────────────────────────────────────────
const frontendBuild = path.join(__dirname, 'build');
app.use(express.static(frontendBuild));

// Send all non-API requests to index.html (SPA routing)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
  return res.sendFile(path.join(frontendBuild, 'index.html'));
});

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ── Global error handler ──────────────────────────────────────────────────────
app.use(errorHandler);

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 9601;

// Listen first so the proxy always gets a response, then connect to MongoDB.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} [${process.env.NODE_ENV}]`);
});
connectDB();
module.exports = app;
