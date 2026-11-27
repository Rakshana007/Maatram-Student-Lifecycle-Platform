
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    default: ''
  },
  college: {
    type: String,
    default: ''
  },
  department: {
    type: String,
    default: ''
  },
  yearOfStudy: {
    type: Number
  },
  admissionYear: {
    type: Number
  },
  sangamamAttendance: [{
    year: Number,
    attended: {
      type: Boolean,
      default: false
    }
  }],
  status: {
    type: String,
    default: 'Student'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
