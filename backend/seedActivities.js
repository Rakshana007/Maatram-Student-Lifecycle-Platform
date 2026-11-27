
const mongoose = require('mongoose');
require('dotenv').config();

const Activity = require('./models/Activity');

const activities = [
  'School Visit',
  'Physical Verification',
  'Tele Verification',
  'Plant Plantation',
  'Vahu Siragugal',
  'KK Tutors',
  'Joy of Giving',
  'Kathaipoma'
];

async function seedActivities() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const name of activities) {
      await Activity.updateOne(
        { name },
        { $setOnInsert: { name, volunteerCount: 0 } },
        { upsert: true }
      );
    }

    console.log('All 8 activities created successfully!');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedActivities();
