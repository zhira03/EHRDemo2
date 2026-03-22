# EHR System - Electronic Health Records Platform

A comprehensive Electronic Health Records (EHR) system built with modern web technologies, featuring multi-role authentication, prescription management, drug interaction checking, and real-time doctor collaboration.

## 🎯 Features

- **Multi-Role Authentication**: Support for Doctors, Pharmacists, Patients, and Admins
- **Prescription Management**: Create, view, and manage prescriptions with medications
- **Drug Interaction Checker**: Automatic detection of potential drug interactions
- **Doctor Collaboration**: Real-time collaboration between doctors on prescriptions
- **Patient Profiles**: Comprehensive patient information including medical history and allergies
- **Notifications**: Real-time notifications for collaboration invites and prescription updates
- **Synthetic Data**: Pre-populated database with realistic healthcare data (no HIPAA concerns)

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** for data persistence
- **Socket.io** for real-time features
- **JWT** for authentication
- **Bcrypt** for password hashing

### Frontend
- **React 18** with modern hooks
- **React Router** for navigation
- **Axios** for API calls
- **Socket.io Client** for real-time updates

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas connection)
- npm or yarn

## 🚀 Installation & Setup

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ehr_system
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Seed the database with synthetic data:
```bash
node seed.js
```

Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
npm install
npm start
```

The frontend will open at `http://localhost:3000`

## 🔐 Demo Credentials

Use these credentials to test different roles:

| Role | Email | Password |
|------|-------|----------|
| Doctor | emily.johnson@hospital.com | password123 |
| Doctor | michael.chen@hospital.com | password123 |
| Pharmacist | rachel.davis@pharmacy.com | password123 |
| Patient | john.doe@email.com | password123 |

## 📱 Application Structure

```
EHRDemo2/
├── server/
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API endpoints
│   ├── controllers/      # Business logic
│   ├── middleware/       # Auth & validation
│   ├── utils/            # Helper functions
│   ├── data/             # Synthetic data
│   ├── index.js          # Server entry point
│   └── seed.js           # Database seeder
│
└── client/
    ├── src/
    │   ├── pages/        # Page components
    │   ├── components/   # Reusable components
    │   ├── services/     # API services
    │   ├── context/      # React context (Auth)
    │   ├── styles/       # CSS files
    │   ├── App.js        # Main component
    │   └── index.js      # React entry point
    └── public/
        └── index.html
```

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Create patient profile
- `GET /api/patients/:id` - Get patient details
- `PUT /api/patients/:id` - Update patient

### Prescriptions
- `POST /api/prescriptions` - Create prescription
- `GET /api/prescriptions/patient/:patientId` - Get patient's prescriptions
- `GET /api/prescriptions/user/all` - Get user's prescriptions
- `GET /api/prescriptions/:id` - Get prescription details
- `PUT /api/prescriptions/:id` - Update prescription
- `POST /api/prescriptions/:id/approve` - Pharmacist approval

### Drugs
- `GET /api/drugs` - Search drugs
- `GET /api/drugs/:id` - Get drug details
- `POST /api/drugs/check-interactions` - Check drug interactions

### Collaboration
- `POST /api/collaborations` - Start collaboration
- `POST /api/collaborations/:id/accept` - Accept invite
- `POST /api/collaborations/:id/message` - Add message
- `GET /api/collaborations/prescription/:prescriptionId` - Get collaboration
- `GET /api/collaborations` - Get user's collaborations

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read

## 🔍 Key Features in Detail

### 1. Multi-Role Authentication
- Role-based access control (RBAC) implemented at route level
- Each role has specific permissions:
  - **Doctor**: Create prescriptions, manage patients, collaborate
  - **Pharmacist**: Review prescriptions, check interactions, approve prescriptions
  - **Patient**: View own prescriptions and medical information
  - **Admin**: Manage system and drugs

### 2. Prescription Management
- Create prescriptions with multiple medications
- Add detailed dosage and administration instructions
- Track prescription status (active, pending, completed, cancelled)
- Support for refills

### 3. Drug Interaction Checker
- Automatic detection when creating prescriptions
- Comprehensive database with common medications
- Severity levels: mild, moderate, severe
- Detailed interaction descriptions and warnings

### 4. Real-Time Collaboration
- Doctors can invite other doctors to collaborate on prescriptions
- Real-time messaging within collaboration
- Socket.io for instant updates
- Message types: comments, suggestions, alerts, updates

### 5. Synthetic Data
- Pre-created users in different roles
- Sample patients with realistic medical profiles
- Drug database with common medications and interactions
- All data is synthetic for privacy (no HIPAA concerns)

## 🗄️ Database Models

### User
- Authentication info, role, specialization (for doctors)
- Hospital/organization information
- Contact details

### Patient
- Associated user account
- Medical history, allergies, blood type
- Emergency contact
- Insurance information
- Primary doctor assignment

### Prescription
- Associated patient and prescriber
- Multiple medications with dosage details
- Diagnosis and status
- Interaction tracking
- Collaborator list
- Refill information

### Prescription Collaboration
- Tracks who's collaborating on a prescription
- Real-time messaging between collaborators
- Status tracking (invited, accepted, rejected)

### Drug
- Drug name and generic name
- Classifications and interactions
- Side effects and contraindications
- Dosage information for different populations

### Notification
- User notifications for invites, updates, interactions
- Read/unread status
- Type classification

## 💻 Running the Application

### Terminal 1 (Backend)
```bash
cd server
npm install
node seed.js  # Seed data first
npm start
```

### Terminal 2 (Frontend)
```bash
cd client
npm install
npm start
```

### With Auto-Reload (Development)
```bash
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm start
```

## 🧪 Testing the Features

1. **Login with different roles** to see role-specific dashboards
2. **Doctor workflow**:
   - Create a new patient via "Add New Patient"
   - Create a prescription for the patient
   - View drug interactions automatically
   - Invite another doctor to collaborate
3. **Pharmacist workflow**:
   - Review pending prescriptions
   - Check for interactions
   - Approve prescriptions
4. **Patient workflow**:
   - View own prescriptions
   - See prescription details and medications

## 🔒 Security Considerations

- JWT-based token authentication (expires in 7 days)
- Password hashing with bcrypt
- Role-based access control on all routes
- Input validation on all endpoints
- CORS configured for development

## 📊 Data Models Overview

```
User (doctor, pharmacist, patient, admin)
├── Patient Profile
│   ├── Medical History
│   ├── Allergies
│   └── Prescriptions
│       ├── Medications
│       │   └── Drugs (with interactions)
│       └── Collaborations
│           └── Messages
```

## 🛣️ Future Enhancements

- Electronic prescription refill requests
- Medication reminder system
- Appointment scheduling
- Medical test results integration
- Billing and insurance integration
- Mobile app
- Advanced analytics dashboard
- Telemedicine integration

## 📝 Notes

- This system uses synthetic data only - no real patient information
- Perfect for development, testing, and demonstrations
- No HIPAA requirements since using synthetic data
- Can be extended with real data with appropriate compliance measures

## ❓ Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or provide correct Atlas connection string in `.env`

### Port Already in Use
- Change PORT in `.env` if 5000 is used
- Change proxy in client `package.json` if needed

### CORS Errors
- Check FRONTEND_URL in backend `.env`
- Ensure frontend is running on the configured URL

### Drug Interactions Not Showing
- Verify drugs exist in database
- Run `node seed.js` to repopulate drug database

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

**Built with ❤️ for healthcare professionals**
