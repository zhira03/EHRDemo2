const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/authMiddleware');
const patientController = require('../controllers/patientController');

router.get('/', auth, patientController.getAllPatients);
router.post('/', auth, authorize('doctor'), patientController.createPatient);
router.get('/:id', auth, patientController.getPatient);
router.put('/:id', auth, authorize('doctor'), patientController.updatePatient);

module.exports = router;
