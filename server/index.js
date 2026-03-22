const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ehr_system')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/patients', require('./routes/patientRoutes'));
app.use('/api/prescriptions', require('./routes/prescriptionRoutes'));
app.use('/api/drugs', require('./routes/drugRoutes'));
app.use('/api/collaborations', require('./routes/collaborationRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));

// Real-time Socket.io connections
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('join_collaboration', (prescriptionId) => {
    socket.join(`prescription_${prescriptionId}`);
  });

  socket.on('prescription_update', (data) => {
    io.to(`prescription_${data.prescriptionId}`).emit('prescription_changed', data);
  });

  socket.on('send_message', (data) => {
    io.to(`prescription_${data.prescriptionId}`).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Store io in app for use in routes
app.set('io', io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`EHR System Backend running on port ${PORT}`);
});
