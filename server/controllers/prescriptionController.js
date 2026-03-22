const Prescription = require('../models/Prescription');
const Drug = require('../models/Drug');
const Patient = require('../models/Patient');
const User = require('../models/User')
const { checkDrugInteractions } = require('../utils/interactionChecker');

// Create prescription
exports.createPrescription = async (req, res) => {
  try {
    const { patientId, medications, diagnosis, notes, refills } = req.body;

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const prescription = new Prescription({
      patient: patientId,
      prescriber: req.user.userId,
      medications,
      diagnosis,
      notes,
      refills,
      refillsRemaining: refills
    });

    // Check for drug interactions
    const interactions = await checkDrugInteractions(medications);
    if (interactions.length > 0) {
      prescription.potentialInteractions = interactions;
    }

    await prescription.save();
    await prescription.populate([
      { path: 'patient', populate: { path: 'user' } },
      { path: 'prescriber', select: 'name specialization' },
      { path: 'medications.drug' }
    ]);

    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: 'Error creating prescription', error: error.message });
  }
};

// Get prescriptions for patient
exports.getByPatient = async (req, res) => {
  try {
    const { patientId } = req.params; // This is the User ID (...1004)

    // 1. Find the Patient document linked to this User
    const patientDoc = await Patient.findOne({ user: patientId }).select('_id');

    if (!patientDoc) {
      return res.status(404).json({ message: 'Patient record not found' });
    }

    console.log(`Discovered Patient ID: ${patientDoc._id}`);

    // 2. Query prescriptions using the Patient's _id (...1011)
    const prescriptions = await Prescription.find({ patient: patientDoc._id })
      .populate({
        path: 'patient',
        select: 'user',
        populate: { path: 'user', select: 'name email' } // Nested if you need user details
      })
      .populate('prescriber', 'name specialization')
      .populate('medications.drug')
      .populate('collaborators.doctor', 'name specialization');

    res.status(200).json({
      count: prescriptions.length,
      prescriptions,
    });
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ message: 'Error fetching prescriptions', error: error.message });
  }
};
// Get all prescriptions for logged-in doctor
exports.getPrescriptionsByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;

    // Validate the doctorId is a valid ObjectId
    // if (!mongoose.Types.ObjectId.isValid(doctorId)) {
    //   return res.status(400).json({ message: 'Invalid doctor ID' });
    // }

    // Optional: restrict doctors to only view their own prescriptions
    // if (req.user.role === 'doctor' && req.user._id.toString() !== doctorId) {
    //   return res.status(403).json({ message: 'Not authorized to view these prescriptions' });
    // }

    const prescriptions = await Prescription.find({ prescriber: doctorId })
      .populate('patient', 'name email phone')
      .populate('prescriber', 'name email specialization')
      .populate('medications.drug', 'name dosageForm strength')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: prescriptions.length,
      prescriptions
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all prescriptions for logged-in user
exports.getUserPrescriptions = async (req, res) => {
  try {
    const role = req.user.role;
    let query = {};

    if (role === 'doctor') {
      query = { prescriber: req.user.userId };
    } else if (role === 'pharmacist') {
      query = { pharmacist: req.user.userId };
    }

    const prescriptions = await Prescription.find(query)
      .populate('patient', 'user')
      .populate('prescriber', 'name specialization')
      .populate('pharmacist', 'name')
      .populate('medications.drug');

    res.status(200).json({
      count: prescriptions.length,
      prescriptions
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching prescriptions', error: error.message });
  }
};

// Update prescription
exports.updatePrescription = async (req, res) => {
  try {
    let prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    Object.assign(prescription, req.body);
    await prescription.save();
    await prescription.populate([
      { path: 'medications.drug' },
      { path: 'prescriber', select: 'name specialization' }
    ]);

    const io = req.app.get('io');
    io.emit('prescription_updated', prescription);

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: 'Error updating prescription', error: error.message });
  }
};

// Pharmacist approves prescription
exports.approvePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    prescription.pharmacist = req.user.userId;
    prescription.pharmacistApprovalDate = new Date();
    prescription.isReviewedForInteractions = true;
    prescription.status = 'approved';

    await prescription.save();
    await prescription.populate([
      { path: 'pharmacist', select: 'name' },
      { path: 'medications.drug' }
    ]);

    const io = req.app.get('io');
    io.emit('prescription_approved', prescription);

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: 'Error approving prescription', error: error.message });
  }
};

// Get single prescription
exports.getPrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate([
        { path: 'patient', populate: { path: 'user' } },
        { path: 'prescriber', select: 'name specialization email' },
        { path: 'pharmacist', select: 'name email' },
        { path: 'medications.drug' },
        { path: 'collaborators.doctor', select: 'name specialization email' }
      ]);

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching prescription', error: error.message });
  }
};
