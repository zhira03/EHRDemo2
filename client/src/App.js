import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { PrescriptionDetail } from './pages/PrescriptionDetail';
import { CreatePrescription } from './pages/CreatePrescription';
import { PrescriptionSection } from './pages/prescription';
import { CreatePatient } from './pages/CreatePatient';
import { PatientDetail } from './pages/PatientDetail';
import './styles/global.css';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function AppRoutes() {
  const { isAuthenticated, loading } = useContext(AuthContext);

  // CRITICAL: If your AuthProvider is still "loading" user data from an API, 
  // you MUST return null or a spinner here. If you don't, isAuthenticated 
  // will flip from false -> true, triggering the loop.
  if (loading) return <div>Loading...</div>; 

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
      <Route path="/prescription/:id" element={<PrivateRoute><PrescriptionDetail /></PrivateRoute>} />
      <Route path="/create-prescription" element={<PrivateRoute><PrescriptionSection /></PrivateRoute>} />
      <Route path="/create-patient" element={<PrivateRoute><CreatePatient /></PrivateRoute>} />
      <Route path="/patient/:id" element={<PrivateRoute><PatientDetail /></PrivateRoute>} />
      {/* ... other protected routes ... */}
      
      
      {/* Fallback */}
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
