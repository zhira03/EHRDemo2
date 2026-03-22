import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { prescriptionService, patientService, drugService } from '../services/api';
import '../styles/forms.css';

export const CreatePrescription = () => {
  const { user } = useContext(AuthContext);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    diagnosis: '',
    medications: [{ drug: '', dosage: '', frequency: '', duration: '', instructions: '' }],
    notes: '',
    refills: 0
  });
  const [drugs, setDrugs] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await patientService.getAll();
      setPatients(res.data);
    } catch (error) {
      console.error('Error loading patients:', error);
    }
  };

  const handleDrugSearch = async (medicationIndex, value) => {
    if (value.length > 2) {
      try {
        const res = await drugService.getAll(value);
        setDrugs(res.data);
      } catch (error) {
        console.error('Error searching drugs:', error);
      }
    }
  };

  const handleSelectDrug = (medicationIndex, drug) => {
    const newMedications = [...formData.medications];
    newMedications[medicationIndex].drug = drug._id;
    setFormData({ ...formData, medications: newMedications });
    checkInteractions(newMedications.filter(m => m.drug));
  };

  const checkInteractions = async (medications) => {
    const drugIds = medications.map(m => m.drug).filter(Boolean);
    if (drugIds.length >= 2) {
      try {
        const res = await drugService.checkInteractions({ drugIds });
        setInteractions(res.data.interactions);
      } catch (error) {
        console.error('Error checking interactions:', error);
      }
    } else {
      setInteractions([]);
    }
  };

  const handleAddMedication = () => {
    setFormData({
      ...formData,
      medications: [...formData.medications, { drug: '', dosage: '', frequency: '', duration: '', instructions: '' }]
    });
  };

  const handleRemoveMedication = (index) => {
    const newMedications = formData.medications.filter((_, i) => i !== index);
    setFormData({ ...formData, medications: newMedications });
    checkInteractions(newMedications);
  };

  const handleMedicationChange = (index, field, value) => {
    const newMedications = [...formData.medications];
    newMedications[index][field] = value;
    setFormData({ ...formData, medications: newMedications });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await prescriptionService.create(formData);
      alert('Prescription created successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating prescription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate(-1)}>← Back</button>

      <form onSubmit={handleSubmit} className="form">
        <h2>Create Prescription</h2>

        <div className="form-group">
          <label>Select Patient:</label>
          <select required value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}>
            <option value="">-- Select a patient --</option>
            {patients.map(p => (
              <option key={p._id} value={p._id}>{p.user?.name} - {p.user?.email}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Diagnosis:</label>
          <textarea required value={formData.diagnosis} onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })} placeholder="Enter diagnosis" />
        </div>

        <h3>Medications</h3>
        {formData.medications.map((med, index) => (
          <div key={index} className="medication-form">
            <h4>Medication {index + 1}</h4>
            
            <div className="form-group">
              <label>Drug:</label>
              <input
                type="text"
                onChange={(e) => handleDrugSearch(index, e.target.value)}
                placeholder="Search for drug..."
              />
              {drugs.length > 0 && (
                <div className="drug-suggestions">
                  {drugs.map(drug => (
                    <div key={drug._id} className="suggestion" onClick={() => handleSelectDrug(index, drug)}>
                      {drug.name} ({drug.genericName})
                    </div>
                  ))}
                </div>
              )}
              {med.drug && <p className="selected">Selected: {med.drug}</p>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Dosage:</label>
                <input value={med.dosage} onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)} placeholder="e.g., 500mg" />
              </div>
              <div className="form-group">
                <label>Frequency:</label>
                <input value={med.frequency} onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)} placeholder="e.g., 3x daily" />
              </div>
              <div className="form-group">
                <label>Duration:</label>
                <input value={med.duration} onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)} placeholder="e.g., 7 days" />
              </div>
            </div>

            <div className="form-group">
              <label>Instructions:</label>
              <textarea value={med.instructions} onChange={(e) => handleMedicationChange(index, 'instructions', e.target.value)} placeholder="Additional instructions" />
            </div>

            {index > 0 && (
              <button type="button" className="btn btn-danger" onClick={() => handleRemoveMedication(index)}>Remove Medication</button>
            )}
          </div>
        ))}

        <button type="button" className="btn btn-secondary" onClick={handleAddMedication}>+ Add Another Medication</button>

        {interactions.length > 0 && (
          <div className="alert alert-warning">
            <h3>⚠️ Potential Drug Interactions Detected</h3>
            {interactions.map((int, i) => (
              <p key={i}><strong>{int.drug1} + {int.drug2}:</strong> {int.description} ({int.severity})</p>
            ))}
          </div>
        )}

        <div className="form-group">
          <label>Notes:</label>
          <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} placeholder="Additional notes" />
        </div>

        <div className="form-group">
          <label>Refills:</label>
          <input type="number" value={formData.refills} onChange={(e) => setFormData({ ...formData, refills: parseInt(e.target.value) })} min="0" />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create Prescription'}</button>
      </form>
    </div>
  );
};
