require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('../config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/medical-records', require('./routes/medicalRecordRoutes'));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🏥 Hospital Management System API is running!',
    endpoints: {
      auth: '/api/auth',
      doctors: '/api/doctors',
      departments: '/api/departments',
      appointments: '/api/appointments',
      medicalRecords: '/api/medical-records',
    },
  });
});

app.use((req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` }));
app.use((err, req, res, next) => res.status(500).json({ success: false, message: err.message }));

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`🚀 Hospital API running on http://localhost:${PORT}`));
