const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    connectDB.lastError = null;
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    connectDB.lastError = err.message;
    console.error(`MongoDB connection error: ${err.message}. Retrying in 15s...`);
    // Keep the HTTP server alive and retry instead of exiting, so the site
    // doesn't drop to a 503 and /api/health can show the real error.
    setTimeout(connectDB, 15000);
  }
};
connectDB.lastError = null;

module.exports = connectDB;
