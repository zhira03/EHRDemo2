import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { patientService } from '../services/api';
import '../styles/forms.css';

export const CreatePatient = () => {
  const [formData, setFormData] = useState({
    userId: '',
    dateOfBirth: '',
    gender: '',
    bloodType: '',
    allergies: '',
    medicalHistory: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = {
        ...formData,
        allergies: formData.allergies.split(',').map(a => a.trim()),
        medicalHistory: formData.medicalHistory.split(',').map(h => h.trim())
      };
      await patientService.create(data);
      alert('Patient created successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating patient from client');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate(-1)}>← Back</button>

      <form onSubmit={handleSubmit} className="form">
        <h2>Create Patient Profile</h2>

        <div className="form-group">
          <label>Date of Birth:</label>
          <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Gender:</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Blood Type:</label>
          <select name="bloodType" value={formData.bloodType} onChange={handleChange}>
            <option value="">-- Select --</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
        </div>

        <div className="form-group">
          <label>Allergies (comma-separated):</label>
          <textarea name="allergies" value={formData.allergies} onChange={handleChange} placeholder="e.g., Penicillin, Peanuts" />
        </div>

        <div className="form-group">
          <label>Medical History (comma-separated):</label>
          <textarea name="medicalHistory" value={formData.medicalHistory} onChange={handleChange} placeholder="e.g., Hypertension, Diabetes" />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create Patient'}</button>
      </form>
    </div>
  );
};
