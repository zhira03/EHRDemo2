// Synthetic appointment data for doctors with patients
const appointments = [
  {
    appointmentId: 'APT001',
    doctorName: 'Dr. Emily Johnson',
    doctorEmail: 'emily.johnson@hospital.com',
    specialization: 'Cardiology',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    timestamp: '2026-03-10 10:30',
    reason: 'Hypertension Follow-up',
    status: 'in-room'
  },
  {
    appointmentId: 'APT002',
    doctorName: 'Dr. Emily Johnson',
    doctorEmail: 'emily.johnson@hospital.com',
    specialization: 'Cardiology',
    patientName: 'Jane Smith',
    patientEmail: 'jane.smith@email.com',
    timestamp: '2026-03-22 14:00',
    reason: 'Chest Pain Evaluation',
    status: 'upcoming'
  },
  {
    appointmentId: 'APT003',
    doctorName: 'Dr. Emily Johnson',
    doctorEmail: 'emily.johnson@hospital.com',
    specialization: 'Cardiology',
    patientName: 'Robert Wilson',
    patientEmail: 'robert.wilson@email.com',
    timestamp: '2026-03-05 09:15',
    reason: 'Atrial Fibrillation Check',
    status: 'virtual'
  },
  {
    appointmentId: 'APT004',
    doctorName: 'Dr. Emily Johnson',
    doctorEmail: 'emily.johnson@hospital.com',
    specialization: 'Cardiology',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    timestamp: '2026-03-01 11:00',
    reason: 'ECG Test',
    status: 'canceled'
  },

  // Dr. Michael Chen (Internal Medicine) - 4 appointments
  {
    appointmentId: 'APT005',
    doctorName: 'Dr. Michael Chen',
    doctorEmail: 'michael.chen@hospital.com',
    specialization: 'Internal Medicine',
    patientName: 'Jane Smith',
    patientEmail: 'jane.smith@email.com',
    timestamp: '2026-03-12 13:30',
    reason: 'Asthma Management Review',
    status: 'in-room'
  },
  {
    appointmentId: 'APT006',
    doctorName: 'Dr. Michael Chen',
    doctorEmail: 'michael.chen@hospital.com',
    specialization: 'Internal Medicine',
    patientName: 'Robert Wilson',
    patientEmail: 'robert.wilson@email.com',
    timestamp: '2026-03-25 10:00',
    reason: 'Cholesterol Medication Adjustment',
    status: 'upcoming'
  },
  {
    appointmentId: 'APT007',
    doctorName: 'Dr. Michael Chen',
    doctorEmail: 'michael.chen@hospital.com',
    specialization: 'Internal Medicine',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    timestamp: '2026-03-08 15:45',
    reason: 'Diabetes Management',
    status: 'virtual'
  },
  {
    appointmentId: 'APT008',
    doctorName: 'Dr. Michael Chen',
    doctorEmail: 'michael.chen@hospital.com',
    specialization: 'Internal Medicine',
    patientName: 'Jane Smith',
    patientEmail: 'jane.smith@email.com',
    timestamp: '2026-03-02 12:00',
    reason: 'General Health Checkup',
    status: 'postponed'
  },

  // Dr. Sarah Williams (Neurology) - 4 appointments
  {
    appointmentId: 'APT009',
    doctorName: 'Dr. Sarah Williams',
    doctorEmail: 'sarah.williams@hospital.com',
    specialization: 'Neurology',
    patientName: 'Robert Wilson',
    patientEmail: 'robert.wilson@email.com',
    timestamp: '2026-03-15 11:30',
    reason: 'Neurological Assessment',
    status: 'in-room'
  },
  {
    appointmentId: 'APT010',
    doctorName: 'Dr. Sarah Williams',
    doctorEmail: 'sarah.williams@hospital.com',
    specialization: 'Neurology',
    patientName: 'John Doe',
    patientEmail: 'john.doe@email.com',
    timestamp: '2026-03-28 16:00',
    reason: 'Headache Consultation',
    status: 'upcoming'
  },
  {
    appointmentId: 'APT011',
    doctorName: 'Dr. Sarah Williams',
    doctorEmail: 'sarah.williams@hospital.com',
    specialization: 'Neurology',
    patientName: 'Jane Smith',
    patientEmail: 'jane.smith@email.com',
    timestamp: '2026-03-07 10:00',
    reason: 'Brain MRI Follow-up',
    status: 'virtual'
  },
  {
    appointmentId: 'APT012',
    doctorName: 'Dr. Sarah Williams',
    doctorEmail: 'sarah.williams@hospital.com',
    specialization: 'Neurology',
    patientName: 'Robert Wilson',
    patientEmail: 'robert.wilson@email.com',
    timestamp: '2026-03-03 14:15',
    reason: 'Seizure Disorder Evaluation',
    status: 'postponed'
  }
];

module.exports = appointments;

