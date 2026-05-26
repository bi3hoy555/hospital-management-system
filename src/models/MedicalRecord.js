const mongoose = require('mongoose');

const prescriptionItemSchema = new mongoose.Schema({
  medicine: { type: String, required: true },
  dosage: { type: String },
  frequency: { type: String }, // e.g. "3 times a day"
  duration: { type: String },  // e.g. "7 days"
  notes: { type: String },
});

const medicalRecordSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  visitDate: { type: Date, default: Date.now },
  chiefComplaint: { type: String, required: true },
  diagnosis: { type: String, required: true },
  treatment: { type: String },
  prescription: [prescriptionItemSchema],
  labTests: [{ type: String }],
  labResults: { type: String },
  bloodPressure: { type: String },
  temperature: { type: Number },
  weight: { type: Number },
  height: { type: Number },
  followUpDate: { type: Date },
  notes: { type: String },
  isConfidential: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
