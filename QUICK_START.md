# QUICK START GUIDE - EHR System

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Automatic Setup (Recommended)

### macOS/Linux
```bash
chmod +x setup.sh
./setup.sh
```

### Windows
```bash
setup.bat
```

## Manual Setup

### Step 1: Backend Setup
```bash
cd server
npm install
cp .env.example .env  # Edit this file with your MongoDB URI
node seed.js          # Populate database with synthetic data
npm start             # Starts on http://localhost:5000
```

### Step 2: Frontend Setup (in another terminal)
```bash
cd client
npm install
npm start             # Starts on http://localhost:3000
```

## MongoDB Setup Options

### Option A: Local MongoDB
```bash
# Install MongoDB Community Edition from: https://docs.mongodb.com/manual/installation/
# Start MongoDB service:
mongod
```
Then in server/.env:
```
MONGODB_URI=mongodb://localhost:27017/ehr_system
```

### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/ehr_system`
4. Add connection string to server/.env

## Troubleshooting

### Port 3000 or 5000 already in use?
- Change PORT in server/.env, update proxy in client/package.json

### Cannot connect to MongoDB?
- Verify MongoDB is running
- Check connection string in .env
- Ensure MongoDB user credentials are correct (for Atlas)

### Node modules issues?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Want to reset database?
```bash
# In server directory:
node seed.js
```

## Project Structure

```
EHRDemo2/
├── server/                  # Node.js/Express backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── controllers/        # Business logic
│   ├── middleware/         # Authentication
│   ├── utils/              # Helper functions
│   ├── data/               # Synthetic data & drug DB
│   ├── index.js            # Main server file
│   ├── seed.js             # Database seeder
│   └── package.json
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── services/       # API communication
│   │   ├── context/        # Auth context
│   │   ├── styles/         # CSS styling
│   │   ├── App.js          # Main component
│   │   └── index.js        # React entry
│   ├── public/
│   └── package.json
│
├── README.md               # Detailed documentation
├── QUICK_START.md          # This file
└── setup.sh/setup.bat      # Automated setup scripts
```

## Demo User Roles & Capabilities

### 🏥 Doctor (emily.johnson@hospital.com)
- ✅ Create and manage patients
- ✅ Create prescriptions
- ✅ Invite other doctors for collaboration
- ✅ Monitor prescription status
- ✅ Add notes for collaborative prescriptions

### 💊 Pharmacist (rachel.davis@pharmacy.com)
- ✅ Review pending prescriptions
- ✅ Check for drug interactions
- ✅ Approve or reject prescriptions
- ✅ Add pharmacy notes
- ✅ Verify medication compatibility

### 👤 Patient (john.doe@email.com)
- ✅ View own prescriptions
- ✅ See medication details
- ✅ Track prescription status
- ✅ View medical history

## Default API Server

All requests to `/api/*` are proxied to `http://localhost:5000`

## Environment Variables

### Server (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ehr_system
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (automatic proxy)
- React proxy set to http://localhost:5000 in package.json

## Real-Time Features

The system uses Socket.io for real-time collaboration:
- Live prescription updates
- Real-time collaboration messages
- Instant notifications
- Multi-user awareness

## Key Features

1. **Multi-Role Authentication** - Doctor, Pharmacist, Patient, Admin roles
2. **Prescription Management** - Full lifecycle management
3. **Drug Interaction Checking** - Automatic detection of dangerous combinations
4. **Doctor Collaboration** - Real-time messaging on prescriptions
5. **Patient Profiles** - Complete medical history and allergies
6. **Synthetic Data** - Pre-populated for immediate use (no HIPAA concerns)

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review error messages and logs
3. Ensure all prerequisites are installed
4. Verify database connectivity

## Security Notes (Development Only)

⚠️ This is a demonstration system with development defaults:
- Change JWT_SECRET in production
- Use strong database passwords
- Enable HTTPS in production
- Implement proper HIPAA compliance for real patient data
- Add rate limiting and input validation
- Use environment-specific configurations

Happy coding! 🚀
