require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const email = 'admin@example.com';
    let admin = await User.findOne({ email });
    if (!admin) {
      admin = new User({ name: 'Admin', email, password: 'Admin123!', role: 'admin' });
      await admin.save();
      console.log('Admin created:', admin.email);
    } else {
      console.log('Admin already exists:', admin.email);
    }
  } catch (e) {
    console.error('Seed error:', e);
  } finally {
    process.exit(0);
  }
}

seed();