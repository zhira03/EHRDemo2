const Patient = require('../models/Patient');
const User = require('../models/User');

// Get all patients (for doctors)
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find()
      .populate('user', 'name email phone')
      .populate('primaryDoctor', 'name specialization');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching patients', error: error.message });
  }
};

// Get single patient
exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('primaryDoctor', 'name specialization');
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching patient', error: error.message });
  }
};

// Create patient (doctor creates)
exports.createPatient = async (req, res) => {
  try {
    const { userId, dateOfBirth, gender, bloodType, allergies, medicalHistory } = req.body;

    let patient = await Patient.findOne({ user: userId });
    if (patient) {
      return res.status(400).json({ message: 'Patient record already exists' });
    }

    patient = new Patient({
      user: userId,
      dateOfBirth,
      gender,
      bloodType,
      allergies,
      medicalHistory,
      primaryDoctor: req.user.userId
    });

    await patient.save();
    await patient.populate('user', 'name email phone');

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Error creating patient here', error: error.message });
  }
};

// Update patient
exports.updatePatient = async (req, res) => {
  try {
    let patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    Object.assign(patient, req.body);
    await patient.save();
    await patient.populate('user', 'name email phone');

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Error updating patient', error: error.message });
  }
};
