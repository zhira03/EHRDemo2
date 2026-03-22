const mongoose = require('mongoose');
const User = require('./models/User');
const Patient = require('./models/Patient');
const Drug = require('./models/Drug');
const Appointment = require('./models/Appointment');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ehr_system');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Patient.deleteMany({});
    await Drug.deleteMany({});
    await Appointment.deleteMany({});
    console.log('Cleared existing data');

    // Seed synthetic users
    const { users, patientProfiles } = require('./data/syntheticData');
    const createdUsers = await User.create(users);
    console.log(`Created ${createdUsers.length} users`);

    // Seed patient profiles
    const patientCreationPromises = patientProfiles.map(profile => {
      return Patient.create({
        user: createdUsers[profile.userIndex]._id,
        dateOfBirth: profile.dateOfBirth,
        gender: profile.gender,
        bloodType: profile.bloodType,
        allergies: profile.allergies,
        medicalHistory: profile.medicalHistory,
        address: profile.address,
        primaryDoctor: createdUsers[0]._id // Assign to first doctor
      });
    });

    const patients = await Promise.all(patientCreationPromises);
    console.log(`Created ${patients.length} patient profiles`);

    // Seed drugs
    const drugDatabase = require('./data/drugDatabase');
    const createdDrugs = await Drug.create(drugDatabase);
    console.log(`Created ${createdDrugs.length} drugs`);

    //seed appointments
    const appointmentDB = require('./data/appointmentsDatabase');
    const createAppointment = await Appointment.create(appointmentDB);
    console.log(`Created ${createAppointment.length} appointments`);

    console.log('✅ Database seeded successfully!');
    console.log('\n=== Demo Credentials ===');
    console.log('Doctor: emily.johnson@hospital.com / password123');
    console.log('Pharmacist: rachel.davis@pharmacy.com / password123');
    console.log('Patient: john.doe@email.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

