import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {PharmacistDashboard} from '../pages/pharma';
import {HealthDashboard} from './patientDashboard';
import { alertService, appointmentService, patientService, prescriptionService } from '../services/api';
import '../styles/dashboard.css';
import Dashboard2 from './dash2';

export const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [patients, setPatients] = useState([]);
  // const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  // const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadData();
  }, [user, navigate]);

  const loadData = async () => {
    try {
      if (user?.role === 'doctor') {
        const patientsRes = await patientService.getAll();
        setPatients(patientsRes.data);
        // const appointInfo = await appointmentService.getAll();
        // setAppointments(appointInfo.data);
        // const alertsInfo = await alertService.getAll();
        // setAlerts(alertsInfo.data);
      }
      
      const prescriptionsRes = await prescriptionService.getByDoctor(user.id);
      setPrescriptions(prescriptionsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderDoctorDash = () => (
    <Dashboard2 />
  );

  const renderPharmacistDash = () => (
    <PharmacistDashboard
      prescriptions={prescriptions}
      user={user}
    />
  );

  const renderPatientDash = () => (
    <HealthDashboard
      name={user.name}
    />
  );

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div >
      {user?.role === 'doctor' && renderDoctorDash()}
      {user?.role === 'pharmacist' && renderPharmacistDash()}
      {user?.role === 'patient' && renderPatientDash()}
    </div>
  );
};
