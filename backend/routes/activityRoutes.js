
const express = require('express');
const Activity = require('../models/Activity');

const router = express.Router();

// GET: Fetch all activities
router.get('/', async (req, res) => {
  try {
    const activities = await Activity.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: activities.length,
      activities
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
