// createAdmin.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./Src/models/Users'); // adjust path if needed

const MONGO_URI = process.env.MONGO_URI;

const createAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    const existingAdmin = await User.findOne({ email: 'admin@ticketing.com' });
    if (existingAdmin) {
      console.log('❗ Admin already exists');
      return process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admin = new User({
      name: 'Super Admin',
      email: 'admin@ticketing.com',
      password: hashedPassword,
      role: 'admin', // IMPORTANT
    });

    await admin.save();
    console.log('✅ Admin created: admin@ticketing.com / admin123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to create admin:', err);
    process.exit(1);
  }
};

createAdmin();
