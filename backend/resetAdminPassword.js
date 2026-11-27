const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const Admin = require('./models/Admin');

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error('Admin email or password missing in .env');
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      console.log('Admin account not found!');
      return;
    }

    admin.password = await bcrypt.hash(password, 12);
    await admin.save();

    console.log('Admin password reset successfully!');

  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

resetPassword();