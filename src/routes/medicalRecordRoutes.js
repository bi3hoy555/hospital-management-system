// medicalRecordRoutes.js
const express = require('express');
const router = express.Router();
const { createRecord, getPatientRecords, getMyRecords, getRecord, updateRecord } = require('../controllers/medicalRecordController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('doctor'), createRecord);
router.get('/my', protect, authorize('patient'), getMyRecords);
router.get('/patient/:patientId', protect, authorize('admin', 'doctor'), getPatientRecords);
router.get('/:id', protect, getRecord);
router.put('/:id', protect, authorize('doctor', 'admin'), updateRecord);

module.exports = router;
