const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/authMiddleware');
const appointmentController = require('../controllers/appointmentController');

router.post('/', auth, authorize('doctor'), appointmentController.create);
router.get('/', auth, authorize('admin'), appointmentController.getAll);
router.get('/date/:id', auth, authorize('doctor', 'admin','patient'), appointmentController.getByDate);
router.get('/doctor/:doctorId', auth, authorize('doctor', 'admin'), appointmentController.getByDoctorId);
router.get('/patient/:patientId', auth, authorize('patient', 'admin'), appointmentController.getByPatientId);
router.put('/:id', auth, authorize('doctor', 'admin'), appointmentController.update);
router.delete('/:id', auth, authorize('admin'), appointmentController.deleteAppointment);

module.exports = router;