import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const getHeaders = () => ({
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const prescriptionService = {
  getAll: () => axios.get(`${API_BASE}/prescriptions`, { headers: getHeaders() }),
  getByDoctor: (doctorId) => axios.get(`${API_BASE}/prescriptions/doctor/${doctorId}`, { headers: getHeaders() }),
  create: (data) => axios.post(`${API_BASE}/prescriptions`, data, { headers: getHeaders() }),
  getByPatient: (patientId) => axios.get(`${API_BASE}/prescriptions/patient/${patientId}`, { headers: getHeaders() }),
  getUserPrescriptions: () => axios.get(`${API_BASE}/prescriptions/user/all`, { headers: getHeaders() }),
  getById: (id) => axios.get(`${API_BASE}/prescriptions/${id}`, { headers: getHeaders() }),
  update: (id, data) => axios.put(`${API_BASE}/prescriptions/${id}`, data, { headers: getHeaders() }),
  approve: (id) => axios.post(`${API_BASE}/prescriptions/${id}/approve`, {}, { headers: getHeaders() })
};

export const patientService = {
  getAll: () => axios.get(`${API_BASE}/patients`, { headers: getHeaders() }),
  create: (data) => axios.post(`${API_BASE}/patients`, data, { headers: getHeaders() }),
  getById: (id) => axios.get(`${API_BASE}/patients/${id}`, { headers: getHeaders() }),
  update: (id, data) => axios.put(`${API_BASE}/patients/${id}`, data, { headers: getHeaders() })
};

export const drugService = {
  getAll: (search) => axios.get(`${API_BASE}/drugs`, { params: { search }, headers: getHeaders() }),
  getById: (id) => axios.get(`${API_BASE}/drugs/${id}`, { headers: getHeaders() }),
  checkInteractions: (drugIds) => axios.post(`${API_BASE}/drugs/check-interactions`, { drugIds }, { headers: getHeaders() })
};

export const appointmentService = {
  getAll: () => axios.get(`${API_BASE}/appointments/getAll`, { headers: getHeaders() }),
  getByDate: (id) => axios.get(`${API_BASE}/appointments/date/${id}`,{ headers: getHeaders() }),
  create: (data) => axios.post(`${API_BASE}/appointments/create`, data, { headers: getHeaders() }),
  getById: (id) => axios.get(`${API_BASE}/appointments/${id}`, { headers: getHeaders() }),
  getByDoctorId: (doctorId) => axios.get(`${API_BASE}/appointments/doctor/${doctorId}`, { headers: getHeaders() }),
  getByPatientId: (patientId) => axios.get(`${API_BASE}/appointments/patient/${patientId}`, { headers: getHeaders() }),
  update: (id, data) => axios.put(`${API_BASE}/appointments/${id}`, data, { headers: getHeaders() })
}

export const alertService = {
  getAll : () => axios.get(`${API_BASE}/alerts`, { headers: getHeaders() }),
  create : (data) => axios.post(`${API_BASE}/alerts`,data, { headers: getHeaders() }),
  getById : (id) => axios.get(`${API_BASE}/alerts/${id}`, { headers: getHeaders() }),
  update: (id, data) => axios.put(`${API_BASE}/alerts/${id}`,data, { headers: getHeaders() })
}

export const collaborationService = {
  create: (data) => axios.post(`${API_BASE}/collaborations`, data, { headers: getHeaders() }),
  acceptInvite: (id) => axios.post(`${API_BASE}/collaborations/${id}/accept`, {}, { headers: getHeaders() }),
  addMessage: (id, data) => axios.post(`${API_BASE}/collaborations/${id}/message`, data, { headers: getHeaders() }),
  getByPrescription: (prescriptionId) => axios.get(`${API_BASE}/collaborations/prescription/${prescriptionId}`, { headers: getHeaders() }),
  getUserCollaborations: () => axios.get(`${API_BASE}/collaborations`, { headers: getHeaders() })
};

export const userService = {
  getByRole: (role) => axios.get(`${API_BASE}/users/by-role/${role}`, { headers: getHeaders() }),
  search: (q, role) => axios.get(`${API_BASE}/users/search`, { params: { q, role }, headers: getHeaders() }),
  getById: (id) => axios.get(`${API_BASE}/users/${id}`, { headers: getHeaders() })
};

export const notificationService = {
  getAll: () => axios.get(`${API_BASE}/notifications`, { headers: getHeaders() }),
  markAsRead: (id) => axios.put(`${API_BASE}/notifications/${id}/read`, {}, { headers: getHeaders() })
};
