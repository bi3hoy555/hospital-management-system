const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String },
  head: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  totalBeds: { type: Number, default: 0 },
  availableBeds: { type: Number, default: 0 },
  floor: { type: Number },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
