const Department = require('../models/Department');

exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true }).populate('head', 'specialization');
    res.json({ success: true, departments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate('head');
    if (!department) return res.status(404).json({ success: false, message: 'Department not found.' });
    res.json({ success: true, department });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json({ success: true, department });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!department) return res.status(404).json({ success: false, message: 'Department not found.' });
    res.json({ success: true, department });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBedAvailability = async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true }, 'name totalBeds availableBeds floor');
    const total = departments.reduce((acc, d) => acc + d.totalBeds, 0);
    const available = departments.reduce((acc, d) => acc + d.availableBeds, 0);
    res.json({ success: true, summary: { totalBeds: total, availableBeds: available, occupiedBeds: total - available }, departments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const Doctor = require('../models/Doctor');
    const Patient = require('../models/Patient');
    const Appointment = require('../models/Appointment');

    const [totalDoctors, totalPatients, totalAppointments, todayAppointments, departments] = await Promise.all([
      Doctor.countDocuments(),
      Patient.countDocuments(),
      Appointment.countDocuments(),
      Appointment.countDocuments({ date: { $gte: new Date().setHours(0,0,0,0) } }),
      Department.find({ isActive: true }, 'name availableBeds totalBeds'),
    ]);

    res.json({
      success: true,
      stats: { totalDoctors, totalPatients, totalAppointments, todayAppointments },
      bedAvailability: departments,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
