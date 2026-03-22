const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    appointmentId: {
        type: String,
        required: true,
        unique: true
    },
    doctorName: String,
    doctorEmail: String,
    specialization: String,
    patientName: String,
    patientEmail: String,
    timestamp: String,
    reason: String,
    status: {
        type: String,
        enum: ['in-room', 'upcoming', 'virtual', 'canceled', 'postponed'] 
    }
}, { id: false, _id: true });

module.exports = mongoose.model('Appointment', appointmentSchema);