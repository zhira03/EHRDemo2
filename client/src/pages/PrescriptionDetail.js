import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { prescriptionService, collaborationService, drugService } from '../services/api';
import '../styles/prescription.css';

export const PrescriptionDetail = () => {
  const { id } = useParams();
  const [prescription, setPrescrip] = useState(null);
  const [collaboration, setCollaboration] = useState(null);
  const [message, setMessage] = useState('');
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadPrescription();
  }, [id]);

  const loadPrescription = async () => {
    try {
      const prescRes = await prescriptionService.getById(id);
      setPrescrip(prescRes.data);

      // Check for collaborations
      try {
        const collabRes = await collaborationService.getByPrescription(id);
        setCollaboration(collabRes.data);
      } catch (err) {
        // No collaboration yet
      }

      // Check interactions
      if (prescRes.data.medications?.length > 1) {
        const drugIds = prescRes.data.medications.map(m => m.drug);
        try {
          const interRes = await drugService.checkInteractions({ drugIds });
          setInteractions(interRes.data.interactions);
        } catch (err) {
          console.error('Error checking interactions:', err);
        }
      }

      setLoading(false);
    } catch (error) {
      console.error('Error loading prescription:', error);
      setLoading(false);
    }
  };

  const handleAddMessage = async (e) => {
    e.preventDefault();
    if (!collaboration || !message.trim()) return;

    try {
      await collaborationService.addMessage(collaboration._id, {
        content: message,
        messageType: 'comment'
      });
      setMessage('');
      loadPrescription();
    } catch (error) {
      console.error('Error adding message:', error);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'severe': return '#d32f2f';
      case 'moderate': return '#f57c00';
      case 'mild': return '#fbc02d';
      default: return '#333';
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (!prescription) return <div className="container"><p>Prescription not found</p></div>;

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="prescription-detail">
        <h2>Prescription Details</h2>

        <div className="info-section">
          <h3>Patient Information</h3>
          <p><strong>Name:</strong> {prescription.patient?.user?.name}</p>
          <p><strong>Email:</strong> {prescription.patient?.user?.email}</p>
          <p><strong>Blood Type:</strong> {prescription.patient?.bloodType}</p>
        </div>

        <div className="info-section">
          <h3>Diagnosis & Status</h3>
          <p><strong>Diagnosis:</strong> {prescription.diagnosis}</p>
          <p><strong>Status:</strong> <span className={`status ${prescription.status}`}>{prescription.status}</span></p>
          <p><strong>Prescriber:</strong> {prescription.prescriber?.name} ({prescription.prescriber?.specialization})</p>
          {prescription.pharmacist && <p><strong>Approved by:</strong> {prescription.pharmacist.name}</p>}
        </div>

        <div className="info-section">
          <h3>Medications ({prescription.medications?.length || 0})</h3>
          {prescription.medications?.map((med, index) => (
            <div key={index} className="medication-item">
              <h4>{med.drug?.name || 'Unknown Drug'}</h4>
              <p><strong>Dosage:</strong> {med.dosage}</p>
              <p><strong>Frequency:</strong> {med.frequency}</p>
              <p><strong>Duration:</strong> {med.duration}</p>
              <p><strong>Instructions:</strong> {med.instructions}</p>
            </div>
          ))}
        </div>

        {interactions.length > 0 && (
          <div className="info-section alert-section">
            <h3>⚠️ Drug Interactions</h3>
            {interactions.map((interaction, idx) => (
              <div key={idx} className="interaction-item" style={{ borderLeft: `4px solid ${getSeverityColor(interaction.severity)}` }}>
                <p><strong>{interaction.drug1} + {interaction.drug2}</strong></p>
                <p><strong>Severity:</strong> <span style={{ color: getSeverityColor(interaction.severity) }}>{interaction.severity.toUpperCase()}</span></p>
                <p><strong>Details:</strong> {interaction.description}</p>
              </div>
            ))}
          </div>
        )}

        {prescription.notes && (
          <div className="info-section">
            <h3>Notes</h3>
            <p>{prescription.notes}</p>
          </div>
        )}

        {collaboration && (
          <div className="collaboration-section">
            <h3>Collaboration</h3>
            <div className="collaborators">
              <p><strong>Initiated by:</strong> {collaboration.initiator?.name}</p>
              <p><strong>Collaborators:</strong></p>
              <ul>
                {collaboration.collaborators?.map(c => (
                  <li key={c.doctor?._id}>{c.doctor?.name} - {c.status}</li>
                ))}
              </ul>
            </div>

            <div className="messages-section">
              <h4>Messages</h4>
              <div className="messages-list">
                {collaboration.messages?.map((msg, idx) => (
                  <div key={idx} className={`message ${msg.messageType}`}>
                    <strong>{msg.sender?.name}:</strong> {msg.content}
                    <small>{new Date(msg.timestamp).toLocaleString()}</small>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddMessage} className="message-form">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">Send</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
