const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
  startTime: { type: String }, // e.g. "09:00"
  endTime: { type: String },   // e.g. "17:00"
  maxAppointments: { type: Number, default: 20 },
});

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: { type: String, required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  licenseNumber: { type: String, required: true, unique: true },
  experience: { type: Number, default: 0 }, // years
  qualification: { type: String },
  consultationFee: { type: Number, default: 0 },
  schedule: [scheduleSchema],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
