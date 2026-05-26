const Doctor = require('../models/Doctor');
const User = require('../models/User');

exports.getDoctors = async (req, res) => {
  try {
    const { specialization, department, available, page = 1, limit = 10 } = req.query;
    const query = {};
    if (specialization) query.specialization = { $regex: specialization, $options: 'i' };
    if (department) query.department = department;
    if (available === 'true') query.isAvailable = true;

    const total = await Doctor.countDocuments(query);
    const doctors = await Doctor.find(query)
      .populate('user', 'name email phone')
      .populate('department', 'name')
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, doctors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('department', 'name description');
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found.' });
    res.json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createDoctor = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, department, licenseNumber, experience, qualification, consultationFee, schedule } = req.body;

    if (await User.findOne({ email })) {
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    const user = await User.create({ name, email, password, phone, role: 'doctor' });
    const doctor = await Doctor.create({ user: user._id, specialization, department, licenseNumber, experience, qualification, consultationFee, schedule });

    res.status(201).json({ success: true, message: 'Doctor created.', doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found.' });
    res.json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDoctorSchedule = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).select('schedule consultationFee').populate('user', 'name');
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found.' });
    res.json({ success: true, schedule: doctor.schedule, consultationFee: doctor.consultationFee });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
