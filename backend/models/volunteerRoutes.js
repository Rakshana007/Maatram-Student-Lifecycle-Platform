
const express = require('express');
const Volunteer = require('./models/Volunteer');
const Activity = require('./models/Activity');

const router = express.Router();

// GET: Fetch all registered volunteers
router.get('/', async (req, res) => {
  try {
    const volunteers = await Volunteer.find()
      .populate('activity', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      volunteers
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// POST: Register a new volunteer
router.post('/', async (req, res) => {
  try {
    const { name, email, activity } = req.body;

    if (!name || !email || !activity) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and activity are required'
      });
    }

    const selectedActivity = await Activity.findById(activity);

    if (!selectedActivity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    const volunteer = await Volunteer.create({
      name,
      email,
      activity
    });

    await Activity.findByIdAndUpdate(activity, {
      $inc: { volunteerCount: 1 }
    });

    res.status(201).json({
      success: true,
      message: 'Volunteer registered successfully',
      volunteer
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
