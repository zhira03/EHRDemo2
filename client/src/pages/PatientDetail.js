import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { patientService, prescriptionService, collaborationService, userService } from '../services/api';
import '../styles/patient.css';

export const PatientDetail = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);
  const [showCollabForm, setShowCollabForm] = useState(false);
  const [selectedDoctors, setSelectedDoctors] = useState([]);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [selectedPrescription, setSelectedPrescription] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const patientRes = await patientService.getById(id);
      setPatient(patientRes.data);

      const prescriptionsRes = await prescriptionService.getByPatient(id);
      setPrescriptions(prescriptionsRes.data);

      if (user?.role === 'doctor') {
        const doctorsRes = await userService.getByRole('doctor');
        setAvailableDoctors(doctorsRes.data.filter(d => d._id !== user.userId));
      }

      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const handleStartCollaboration = async (prescriptionId) => {
    if (selectedDoctors.length === 0) {
      alert('Please select at least one doctor');
      return;
    }

    try {
      await collaborationService.create({
        prescriptionId,
        collaboratorIds: selectedDoctors
      });
      alert('Collaboration invitation sent!');
      setSelectedDoctors([]);
      setShowCollabForm(false);
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error starting collaboration');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (!patient) return <div className="container"><p>Patient not found</p></div>;

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="patient-detail">
        <h2>Patient Profile</h2>

        <div className="info-section">
          <h3>Basic Information</h3>
          <p><strong>Name:</strong> {patient.user?.name}</p>
          <p><strong>Email:</strong> {patient.user?.email}</p>
          <p><strong>Phone:</strong> {patient.user?.phone}</p>
          <p><strong>Date of Birth:</strong> {patient.dateOfBirth ? new Date(patient.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
          <p><strong>Gender:</strong> {patient.gender || 'N/A'}</p>
        </div>

        <div className="info-section">
          <h3>Medical Information</h3>
          <p><strong>Blood Type:</strong> {patient.bloodType || 'N/A'}</p>
          <p><strong>Allergies:</strong> {patient.allergies?.length > 0 ? patient.allergies.join(', ') : 'None'}</p>
          <p><strong>Medical History:</strong> {patient.medicalHistory?.length > 0 ? patient.medicalHistory.join(', ') : 'None'}</p>
        </div>

        <div className="section">
          <h3>Prescriptions ({prescriptions.length})</h3>
          {prescriptions.map(prescription => (
            <div key={prescription._id} className="prescription-card">
              <div onClick={() => navigate(`/prescription/${prescription._id}`)}>
                <h4>{prescription.diagnosis}</h4>
                <p>Status: <span className={`status ${prescription.status}`}>{prescription.status}</span></p>
                <p>Created: {new Date(prescription.createdAt).toLocaleDateString()}</p>
                <p>Medications: {prescription.medications?.length}</p>
              </div>
              {user?.role === 'doctor' && (
                <button className="btn btn-secondary" onClick={() => {
                  setSelectedPrescription(prescription._id);
                  setShowCollabForm(true);
                }}>Collaborate</button>
              )}
            </div>
          ))}
        </div>

        {showCollabForm && selectedPrescription && (
          <div className="collaboration-form">
            <h3>Start Collaboration</h3>
            <div className="doctor-selector">
              {availableDoctors.map(doctor => (
                <label key={doctor._id}>
                  <input
                    type="checkbox"
                    checked={selectedDoctors.includes(doctor._id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedDoctors([...selectedDoctors, doctor._id]);
                      } else {
                        setSelectedDoctors(selectedDoctors.filter(id => id !== doctor._id));
                      }
                    }}
                  />
                  {doctor.name} - {doctor.specialization}
                </label>
              ))}
            </div>
            <div className="button-group">
              <button className="btn btn-primary" onClick={() => handleStartCollaboration(selectedPrescription)}>
                Send Invitations
              </button>
              <button className="btn btn-secondary" onClick={() => setShowCollabForm(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
