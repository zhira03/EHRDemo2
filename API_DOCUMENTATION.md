# EHR System - API Documentation

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://your-domain.com/api`

## Authentication
All requests (except login/register) require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## Response Format
```json
{
  "data": { ... },
  "message": "Success message",
  "error": null
}
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "name": "Dr. John Smith",
  "email": "john@hospital.com",
  "password": "securepass123",
  "role": "doctor",
  "specialization": "Cardiology",
  "hospital": "City Hospital",
  "phone": "555-0100"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "Dr. John Smith",
    "email": "john@hospital.com",
    "role": "doctor"
  }
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@hospital.com",
  "password": "securepass123"
}
```

Response: Same as Register

### Get Current User
**GET** `/auth/me`

Requires Authentication: ✅

Response:
```json
{
  "id": "...",
  "name": "Dr. John Smith",
  "email": "john@hospital.com",
  "role": "doctor",
  "specialization": "Cardiology"
}
```

---

## 👥 User Endpoints

### Get Users by Role
**GET** `/users/by-role/:role`

Parameters:
- role: `doctor`, `pharmacist`, `patient`, `admin`

Response:
```json
[
  {
    "id": "...",
    "name": "Dr. Emily Johnson",
    "email": "emily@hospital.com",
    "role": "doctor",
    "specialization": "Cardiology",
    "hospital": "City Hospital"
  }
]
```

### Search Users
**GET** `/users/search?q=john&role=doctor`

Query Parameters:
- q: Search query (name or email)
- role: (optional) Filter by role

### Get User Profile
**GET** `/users/:id`

---

## 🩺 Patient Endpoints

### Get All Patients
**GET** `/patients`

Requires: `doctor` or `admin` role

Response:
```json
[
  {
    "id": "...",
    "user": { "name": "John Doe", "email": "john@email.com" },
    "dateOfBirth": "1975-03-15",
    "gender": "Male",
    "bloodType": "O+",
    "allergies": ["Penicillin"],
    "medicalHistory": ["Hypertension", "Type 2 Diabetes"],
    "primaryDoctor": "..."
  }
]
```

### Create Patient Profile
**POST** `/patients`

Requires: `doctor` role

Request:
```json
{
  "userId": "patient_user_id",
  "dateOfBirth": "1975-03-15",
  "gender": "Male",
  "bloodType": "O+",
  "allergies": ["Penicillin"],
  "medicalHistory": ["Hypertension"]
}
```

### Get Patient Details
**GET** `/patients/:id`

### Update Patient
**PUT** `/patients/:id`

Requires: `doctor` role

---

## 💊 Prescription Endpoints

### Create Prescription
**POST** `/prescriptions`

Requires: `doctor` role

Request:
```json
{
  "patientId": "...",
  "diagnosis": "Type 2 Diabetes",
  "medications": [
    {
      "drug": "drug_id",
      "dosage": "500mg",
      "frequency": "3x daily",
      "duration": "7 days",
      "instructions": "Take with food"
    }
  ],
  "notes": "Initial treatment",
  "refills": 3
}
```

Response:
```json
{
  "id": "...",
  "patient": "...",
  "prescriber": "...",
  "medications": [...],
  "diagnosis": "Type 2 Diabetes",
  "status": "active",
  "potentialInteractions": [
    {
      "drugA": "Metformin",
      "drugB": "Warfarin",
      "severity": "moderate",
      "description": "May increase anticoagulant effect"
    }
  ]
}
```

### Get Prescriptions by Patient
**GET** `/prescriptions/patient/:patientId`

Response: Array of prescriptions

### Get User's Prescriptions
**GET** `/prescriptions/user/all`

Returns based on role:
- Doctor: Prescriptions they created
- Pharmacist: Prescriptions assigned for review

### Get Prescription Details
**GET** `/prescriptions/:id`

### Update Prescription
**PUT** `/prescriptions/:id`

Requires: `doctor` role

### Approve Prescription (Pharmacist)
**POST** `/prescriptions/:id/approve`

Requires: `pharmacist` role

---

## 🔬 Drug Endpoints

### Search Drugs
**GET** `/drugs?search=metformin`

Query Parameters:
- search: Drug name or generic name

Response:
```json
[
  {
    "id": "...",
    "name": "Metformin",
    "genericName": "Biguanide",
    "class": "Antidiabetic",
    "manufacturer": "Generic",
    "strength": "500mg",
    "interactions": [
      {
        "drugName": "Contrast dye",
        "severity": "severe",
        "description": "Risk of lactic acidosis"
      }
    ]
  }
]
```

### Get Drug Details
**GET** `/drugs/:id`

### Check Drug Interactions
**POST** `/drugs/check-interactions`

Request:
```json
{
  "drugIds": ["drug1_id", "drug2_id", "drug3_id"]
}
```

Response:
```json
{
  "drugs": [
    { "id": "...", "name": "Aspirin" },
    { "id": "...", "name": "Warfarin" }
  ],
  "interactions": [
    {
      "drug1": "Aspirin",
      "drug2": "Warfarin",
      "severity": "severe",
      "description": "Increased bleeding risk"
    }
  ],
  "hasCriticalInteractions": true
}
```

---

## 🤝 Collaboration Endpoints

### Start Collaboration
**POST** `/collaborations`

Request:
```json
{
  "prescriptionId": "...",
  "collaboratorIds": ["doctor1_id", "doctor2_id"]
}
```

Creates collaboration and sends invitations

### Accept Collaboration Invite
**POST** `/collaborations/:id/accept`

Requires: User must be invited

### Add Message to Collaboration
**POST** `/collaborations/:id/message`

Request:
```json
{
  "content": "Please review this interaction concern",
  "messageType": "alert"
}
```

Message Types: `comment`, `suggestion`, `alert`, `update`

### Get Collaboration
**GET** `/collaborations/prescription/:prescriptionId`

Response:
```json
{
  "id": "...",
  "prescription": "...",
  "initiator": { "name": "Dr. Emily Johnson" },
  "collaborators": [
    {
      "doctor": { "name": "Dr. Michael Chen" },
      "status": "accepted",
      "joinedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "messages": [
    {
      "sender": { "name": "Dr. Emily Johnson" },
      "content": "Can you review the drug interaction?",
      "messageType": "comment",
      "timestamp": "2024-01-15T10:35:00Z"
    }
  ]
}
```

### Get User's Collaborations
**GET** `/collaborations`

---

## 🔔 Notification Endpoints

### Get Notifications
**GET** `/notifications`

Response:
```json
[
  {
    "id": "...",
    "user": "...",
    "title": "Collaboration Invitation",
    "message": "Dr. Johnson invited you to collaborate",
    "type": "collaboration_invite",
    "isRead": false,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

Notification Types:
- `collaboration_invite`
- `prescription_update`
- `drug_interaction`
- `message`
- `approval_needed`

### Mark Notification as Read
**PUT** `/notifications/:id/read`

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid input",
  "errors": [...]
}
```

### 401 Unauthorized
```json
{
  "message": "No token, authorization denied"
}
```

### 403 Forbidden
```json
{
  "message": "Forbidden: Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": "Error details"
}
```

---

## Role-Based Access Control

| Endpoint | Doctor | Pharmacist | Patient | Admin |
|----------|--------|-----------|---------|-------|
| Create Patient | ✅ | ❌ | ❌ | ✅ |
| View All Patients | ✅ | ❌ | ❌ | ✅ |
| Create Prescription | ✅ | ❌ | ❌ | ✅ |
| Approve Prescription | ❌ | ✅ | ❌ | ✅ |
| Create Collaboration | ✅ | ❌ | ❌ | ✅ |
| View Own Prescriptions | ✅ | ✅ | ✅ | ✅ |

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "emily.johnson@hospital.com",
    "password": "password123"
  }'
```

### Create Prescription (with token)
```bash
curl -X POST http://localhost:5000/api/prescriptions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "patientId": "PATIENT_ID",
    "diagnosis": "Hypertension",
    "medications": [...],
    "refills": 3
  }'
```

---

## WebSocket Events (Socket.io)

### Real-Time Updates
- `join_collaboration` - Join collaboration room
- `prescription_update` - Prescription changed
- `send_message` - New collaboration message
- `receive_message` - Receive collaboration message
- `collaboration_invite` - New collaboration invite
- `collaborator_joined` - Collaborator accepted invite

---

## Rate Limiting (Production)

Currently: No rate limiting (implement in production)

Recommended:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

---

**Last Updated**: 2024
**API Version**: 1.0
