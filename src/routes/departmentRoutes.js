const express = require('express');
const router = express.Router();
const { getDepartments, getDepartment, createDepartment, updateDepartment, getBedAvailability, getStats } = require('../controllers/departmentController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getDepartments);
router.get('/beds', getBedAvailability);
router.get('/stats', protect, authorize('admin'), getStats);
router.get('/:id', getDepartment);
router.post('/', protect, authorize('admin'), createDepartment);
router.put('/:id', protect, authorize('admin'), updateDepartment);

module.exports = router;
