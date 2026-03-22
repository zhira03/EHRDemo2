const Appointment = require('../models/Appointment');
const User = require('../models/User');

// Generates a collision-resistant appointment ID using timestamp + random suffix
const generateAppointmentId = () => {
    const timestamp = Date.now().toString(36).toUpperCase();       
    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `APT-${timestamp}-${suffix}`;                           
};

const today = () => new Date().toISOString().slice(0, 10); // '2026-03-20'

// Helper: sort appointments by timestamp closest to now
const sortByDate = (appointments) => {
    const now = new Date();
    return appointments.sort((a, b) => {
        const diffA = Math.abs(new Date(a.timestamp) - now);
        const diffB = Math.abs(new Date(b.timestamp) - now);
        return diffA - diffB;
    });
};

exports.create = async (req, res) => {
    try {
        const { patientId, doctorId, time, reason } = req.body;

        const patient = await User.findById(patientId);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        if (patient.role !== 'patient') {
            return res.status(400).json({ message: `User ${patientId} is not a patient (role: ${patient.role})` });
        }

        const doctor = await User.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        if (doctor.role !== 'doctor') {
            return res.status(400).json({ message: `User ${doctorId} is not a doctor (role: ${doctor.role})` });
        }

        const appointment = new Appointment({
            appointmentId: generateAppointmentId(),
            doctorName: doctor.name,
            doctorEmail: doctor.email,
            specialization: doctor.specialization ?? '',
            patientName: patient.name,
            patientEmail: patient.email,
            timestamp: time,
            reason: reason,
            status: 'upcoming',
            doctorId: doctorId,
            patientId: patientId,
        });

        await appointment.save();

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Error creating appointment', error: error.message });
    }
};


exports.getAll = async (req, res) => {
    try {
        const appointments = await Appointment.find();
        res.status(200).json({
            count: appointments.length,
            appointments,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching appointments', error: error.message });
    }
};

exports.getByDate = async (req, res) => {
    try {
        const { userId } = req.params;
        const date = today(); 

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (!['patient', 'doctor'].includes(user.role)) {
            return res.status(403).json({ message: 'Access denied for this role' });
        }

        const emailFilter = user.role === 'patient'
            ? { patientEmail: user.email }
            : { doctorEmail: user.email };

        const baseAppointments = await Appointment.find({
            timestamp: { $regex: `^${today()}` },
            ...emailFilter
        });

        const count = baseAppointments.length;
        const appointments = sortByDate(baseAppointments);

        res.status(200).json({count,appointments});
    } catch (error) {
        res.status(500).json({ message: 'Error fetching appointments by date', error: error.message });
    }
};

exports.getByDoctorId = async (req, res) => {
    try {
        const { doctorId } = req.params;

        const doctor = await User.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        if (doctor.role !== 'doctor') {
            return res.status(400).json({ message: `User ${doctorId} is not a doctor (role: ${doctor.role})` });
        }

        const appointments = await Appointment.find({ doctorEmail: doctor.email });
        res.status(200).json({
            count: appointments.length,
            appointments,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching doctor appointments', error: error.message });
    }
};

exports.getByPatientId = async (req, res) => {
    try {
        const { patientId } = req.params;

        const patient = await User.findById(patientId);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        if (patient.role !== 'patient') {
            return res.status(400).json({ message: `User ${patientId} is not a patient (role: ${patient.role})` });
        }

        const appointments = await Appointment.find({ patientId });
        res.status(200).json({
            count: appointments.length,
            appointments,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching patient appointments', error: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const allowedUpdates = ['timestamp', 'reason', 'status'];

        // Strip out any fields that aren't explicitly allowed to be updated
        const updates = Object.fromEntries(
            Object.entries(req.body).filter(([key]) => allowedUpdates.includes(key))
        );

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: `No valid fields to update. Allowed fields: ${allowedUpdates.join(', ')}`,
            });
        }

        const appointment = await Appointment.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({
            count: appointments.length,
            appointments,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error updating appointment', error: error.message });
    }
};

exports.deleteAppointment = async (req, res) => {
    try {
        const { id } = req.params;

        const appointment = await Appointment.findByIdAndDelete(id);
        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({ message: 'Appointment deleted successfully', appointment });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting appointment', error: error.message });
    }
};