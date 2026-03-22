// Synthetic patient and user data for seeding the database
const users = [
  {
    name: 'Dr. Emily Johnson',
    email: 'emily.johnson@hospital.com',
    password: 'password123', // Will be hashed
    role: 'doctor',
    specialization: 'Cardiology',
    hospital: 'City Hospital',
    phone: '555-0101'
  },
  {
    name: 'Dr. Michael Chen',
    email: 'michael.chen@hospital.com',
    password: 'password123',
    role: 'doctor',
    specialization: 'Internal Medicine',
    hospital: 'City Hospital',
    phone: '555-0102'
  },
  {
    name: 'Dr. Sarah Williams',
    email: 'sarah.williams@hospital.com',
    password: 'password123',
    role: 'doctor',
    specialization: 'Neurology',
    hospital: 'State Medical Center',
    phone: '555-0103'
  },
  {
    name: 'Rachel Davis',
    email: 'rachel.davis@pharmacy.com',
    password: 'password123',
    role: 'pharmacist',
    hospital: 'Central Pharmacy',
    phone: '555-0201'
  },
  {
    name: 'James Martinez',
    email: 'james.martinez@pharmacy.com',
    password: 'password123',
    role: 'pharmacist',
    hospital: 'Downtown Pharmacy',
    phone: '555-0202'
  },
  {
    name: 'John Doe',
    email: 'john.doe@email.com',
    password: 'password123',
    role: 'patient',
    phone: '555-0301'
  },
  {
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    password: 'password123',
    role: 'patient',
    phone: '555-0302'
  },
  {
    name: 'Robert Wilson',
    email: 'robert.wilson@email.com',
    password: 'password123',
    role: 'patient',
    phone: '555-0303'
  },
  {
    name: 'Admin User',
    email: 'admin@hospital.com',
    password: 'password123',
    role: 'admin',
    phone: '555-0401'
  }
];

const patientProfiles = [
  {
    userIndex: 5, // John Doe
    dateOfBirth: '1975-03-15',
    gender: 'Male',
    bloodType: 'O+',
    allergies: ['Penicillin'],
    medicalHistory: ['Hypertension', 'Type 2 Diabetes'],
    address: { street: '123 Main St', city: 'Springfield', state: 'IL', zipCode: '62701' }
  },
  {
    userIndex: 6, // Jane Smith
    dateOfBirth: '1982-07-22',
    gender: 'Female',
    bloodType: 'B+',
    allergies: ['Sulfa drugs'],
    medicalHistory: ['COPD', 'Asthma'],
    address: { street: '456 Oak Ave', city: 'Springfield', state: 'IL', zipCode: '62702' }
  },
  {
    userIndex: 7, // Robert Wilson
    dateOfBirth: '1960-11-08',
    gender: 'Male',
    bloodType: 'A-',
    allergies: [],
    medicalHistory: ['Atrial Fibrillation', 'High Cholesterol'],
    address: { street: '789 Elm St', city: 'Springfield', state: 'IL', zipCode: '62703' }
  }
];

module.exports = { users, patientProfiles };
