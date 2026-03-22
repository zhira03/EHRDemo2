const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/authMiddleware');
const prescriptionController = require('../controllers/prescriptionController');

router.post('/', auth, authorize('doctor'), prescriptionController.createPrescription);
router.get('/patient/:patientId', auth, prescriptionController.getByPatient);
router.get('/doctor/:doctorId', auth, prescriptionController.getPrescriptionsByDoctor);
router.get('/user/all', auth, prescriptionController.getUserPrescriptions);
router.get('/:id', auth, prescriptionController.getPrescription);
router.put('/:id', auth, authorize('doctor'), prescriptionController.updatePrescription);
router.post('/:id/approve', auth, authorize('pharmacist'), prescriptionController.approvePrescription);

module.exports = router;
