
const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');
const Activity = require('../models/Activity');

// Add Volunteer
router.post('/', async (req, res) => {
  try {
    const { studentName, studentEmail, activityId } = req.body;

    if (!studentName || !studentEmail || !activityId) {
      return res.status(400).json({
        success: false,
        message: 'Student name, email and activity are required'
      });
    }

    const activity = await Activity.findById(activityId);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    const volunteer = new Volunteer({
      studentName,
      studentEmail,
      activityId
    });

    await volunteer.save();

    activity.volunteerCount =
      (activity.volunteerCount || 0) + 1;

    await activity.save();

    res.status(201).json({
      success: true,
      message: 'Volunteer added successfully',
      volunteer
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Get All Volunteers
router.get('/', async (req, res) => {
  try {
    const volunteers = await Volunteer.find();

    res.status(200).json({
      success: true,
      count: volunteers.length,
      volunteers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
