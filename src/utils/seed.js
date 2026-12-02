/**
 * Seed script — creates the default admin account if none exists.
 * Run once after first boot: node src/utils/seed.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Admin    = require('../models/Admin');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const existing = await Admin.findOne({ email: 'admin@manchieliteprops.com' });
  if (existing) {
    console.log('Default admin already exists — skipping seed.');
  } else {
    await Admin.create({
      name:     'MEP Admin',
      email:    'admin@manchieliteprops.com',
      password: 'Admin@1234',   // ← change this after first login
      role:     'superadmin',
    });
    console.log('✅  Default admin created:');
    console.log('    Email:    admin@manchieliteprops.com');
    console.log('    Password: Admin@1234');
    console.log('    ⚠️  Change the password immediately after first login!');
  }

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => { console.error(err); process.exit(1); });
