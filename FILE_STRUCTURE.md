# EHR System - File Structure & Reference

## 📁 Complete Project Structure

```
EHRDemo2/
│
├── 📄 README.md                    # Main documentation
├── 📄 QUICK_START.md              # Quick start guide
├── 📄 API_DOCUMENTATION.md        # API endpoints reference
├── 📄 FEATURES_GUIDE.md           # Feature overview & workflows
├── 📄 SETUP.txt                   # Setup summary
├── 🔧 setup.sh                    # Auto-setup script (Linux/macOS)
├── 🔧 setup.bat                   # Auto-setup script (Windows)
├── 📄 .gitignore                  # Git ignore rules
│
├── 📦 server/                     # Backend (Express.js)
│   ├── 📄 package.json            # Node dependencies
│   ├── 📄 .env.example            # Environment template
│   ├── 🚀 index.js                # Server entry point
│   ├── 🔧 seed.js                 # Database seeder
│   │
│   ├── 📁 models/                 # MongoDB schemas
│   │   ├── User.js                # User account model
│   │   ├── Patient.js             # Patient profile model
│   │   ├── Prescription.js        # Prescription model
│   │   ├── Drug.js                # Drug/medication model
│   │   ├── Collaboration.js       # Doctor collaboration model
│   │   └── Notification.js        # Notification model
│   │
│   ├── 📁 routes/                 # API routes
│   │   ├── authRoutes.js          # Auth endpoints
│   │   ├── userRoutes.js          # User endpoints
│   │   ├── patientRoutes.js       # Patient endpoints
│   │   ├── prescriptionRoutes.js  # Prescription endpoints
│   │   ├── drugRoutes.js          # Drug endpoints
│   │   ├── collaborationRoutes.js # Collaboration endpoints
│   │   └── notificationRoutes.js  # Notification endpoints
│   │
│   ├── 📁 controllers/            # Business logic
│   │   ├── authController.js      # Authentication logic
│   │   ├── patientController.js   # Patient operations
│   │   ├── prescriptionController.js # Prescription operations
│   │   ├── drugController.js      # Drug operations
│   │   └── collaborationController.js # Collaboration logic
│   │
│   ├── 📁 middleware/             # Express middleware
│   │   └── authMiddleware.js      # JWT & role validation
│   │
│   ├── 📁 utils/                  # Helper functions
│   │   └── interactionChecker.js  # Drug interaction checker
│   │
│   └── 📁 data/                   # Seed data
│       ├── syntheticData.js       # Synthetic users & patients
│       └── drugDatabase.js        # Drug database with interactions
│
├── 💻 client/                     # Frontend (React)
│   ├── 📄 package.json            # React dependencies
│   │
│   ├── 📁 public/
│   │   └── index.html             # HTML entry point
│   │
│   └── 📁 src/
│       ├── 🎨 App.js              # Main App component
│       ├── 🎨 index.js            # React entry point
│       │
│       ├── 📁 pages/              # Page components
│       │   ├── Login.js           # Login page
│       │   ├── Register.js        # Registration page
│       │   ├── Dashboard.js       # Main dashboard
│       │   ├── PrescriptionDetail.js # Prescription view
│       │   ├── CreatePrescription.js # Prescription creation
│       │   ├── CreatePatient.js   # Patient profile creation
│       │   └── PatientDetail.js   # Patient view & collaboration
│       │
│       ├── 📁 context/            # React Context
│       │   └── AuthContext.js     # Authentication context
│       │
│       ├── 📁 services/           # API communication
│       │   └── api.js             # API service methods
│       │
│       └── 📁 styles/             # CSS styling
│           ├── global.css         # Global styles
│           ├── auth.css           # Auth pages styles
│           ├── dashboard.css      # Dashboard styles
│           ├── forms.css          # Form styles
│           ├── prescription.css   # Prescription view styles
│           └── patient.css        # Patient view styles

```

## 🚀 Quick Start Paths

### First Time Setup
1. Read: `QUICK_START.md` 
2. Run: `./setup.sh` (Unix) or `setup.bat` (Windows)
3. Follow terminal prompts

### For Developers
1. Check: `README.md` for features
2. Review: `API_DOCUMENTATION.md` for endpoints
3. Explore: `FEATURES_GUIDE.md` for workflows

### For API Integration
1. Reference: `API_DOCUMENTATION.md`
2. Endpoints: Organized by resource (users, patients, drugs, etc.)
3. Examples: cURL commands included

## 📌 Key Files Explained

### Backend (`server/`)

**index.js** - Server entry point
- Express app setup
- MongoDB connection
- Socket.io initialization
- Route mounting
- Server startup

**seed.js** - Database seeder
- Clears existing data
- Populates synthetic users
- Creates patient profiles
- Adds drug database
- Prints demo credentials

**models/** - Data schemas
- Define data structure
- Pre-save hooks (password hashing)
- Methods (password comparison)
- Relationships between collections

**routes/** - API endpoints
- URL patterns
- HTTP methods
- Middleware (auth/authorization)
- Controller binding

**controllers/** - Business logic
- Data processing
- Database operations
- Error handling
- Response formatting

**middleware/authMiddleware.js** - Authentication
- JWT verification
- Token extraction
- Role validation
- Permission checks

### Frontend (`client/`)

**App.js** - Main component
- Routes definition
- Private route wrapper
- Context provider setup

**pages/** - Page components
- Full page components
- Form handling
- Data fetching
- Navigation

**context/AuthContext.js** - State management
- Login/logout logic
- Token storage
- User state
- Authorization checks

**services/api.js** - API communication
- Axios configuration
- Token injection
- Request/response handling
- URL construction

**styles/${page}.css** - Component styling
- Page-specific styles
- Responsive design
- Animations
- Color schemes

## 🔑 Important Environment Variables

**Server (.env)**
```
PORT                    # Server port (default: 5000)
MONGODB_URI            # MongoDB connection string
JWT_SECRET             # JWT signing key
NODE_ENV               # Environment (development/production)
FRONTEND_URL           # Frontend URL for CORS
```

**Frontend**
- Automatically proxied via package.json "proxy"
- API base: http://localhost:5000

## 🎯 Role Permissions Matrix

| Feature | Doctor | Pharmacist | Patient | Admin |
|---------|--------|-----------|---------|-------|
| Create Patient | ✅ | ❌ | ❌ | ✅ |
| View All Patients | ✅ | ❌ | ❌ | ✅ |
| Create Prescription | ✅ | ❌ | ❌ | ✅ |
| Update Prescription | ✅ | ❌ | ❌ | ✅ |
| Approve Prescription | ❌ | ✅ | ❌ | ✅ |
| Add Collaboration | ✅ | ❌ | ❌ | ✅ |
| View Own Prescriptions | ✅ | ✅ | ✅ | ✅ |
| Add Drugs | ❌ | ❌ | ❌ | ✅ |
| Check Interactions | ✅ | ✅ | ❌ | ✅ |

## 🔍 Debugging Tips

**Backend Issues**
- Check: `server/.env` configuration
- Verify: MongoDB connection (port 27017)
- View: Terminal logs for errors
- Seed: `node server/seed.js` if data missing

**Frontend Issues**
- Check: Browser console (F12)
- Verify: API proxy in `client/package.json`
- Check: Token storage in localStorage
- Test: API directly with cURL or Postman

**Database Issues**
- Connect: `mongo` (if local MongoDB)
- Check: `db.users.find()` for data
- Verify: Collections created
- Seed: Run `seed.js` to repopulate

## 📊 API Response Examples

**Success Response**
```json
{
  "id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "patient"
}
```

**Error Response**
```json
{
  "message": "Error description",
  "error": "Detailed error info"
}
```

**List Response**
```json
[
  { "id": "1", "name": "Item 1" },
  { "id": "2", "name": "Item 2" }
]
```

## 🧪 Testing Recommendations

1. **Login testing** - Try all 4 roles
2. **Prescription flow** - Create and review
3. **Collaborations** - Invite and message
4. **Interactions** - Trigger warnings
5. **Notifications** - Check real-time updates

## 📱 Responsive Design

- **Mobile**: < 600px
- **Tablet**: 600px - 900px
- **Desktop**: > 900px

All components are mobile-responsive.

## 🔒 Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens for auth
- ✅ Role-based access control
- ✅ CORS configured
- ✅ Input validation
- ✅ Error messages don't expose sensitive data

## 📈 Monitoring & Logging

**Add in production:**
- Request logging middleware
- Error tracking
- Performance monitoring
- Database query logging
- User activity audit logs

## 🛠️ Customization Points

1. **Styling** - CSS files in `client/src/styles/`
2. **Roles** - User model in `server/models/User.js`
3. **Drugs** - `server/data/drugDatabase.js`
4. **Routes** - `server/routes/` files
5. **Pages** - `client/src/pages/` components

## 📚 Documentation Files

| File | Purpose | Audience |
|------|---------|----------|
| README.md | Complete overview | Everyone |
| QUICK_START.md | Setup instructions | New users |
| API_DOCUMENTATION.md | Endpoint reference | Developers |
| FEATURES_GUIDE.md | Feature details | Product team |
| This file | File reference | Developers |
| SETUP.txt | Quick summary | Quick reference |

## 🎓 Learning Path

1. **Beginner**: Read QUICK_START.md → Run setup → Login with demo accounts
2. **Intermediate**: Review API_DOCUMENTATION.md → Try API calls
3. **Advanced**: Explore source code → Customize features → Deploy

## 🚀 Deployment Checklist

- [ ] Change JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Use production MongoDB (Atlas)
- [ ] Update FRONTEND_URL
- [ ] Configure HTTPS
- [ ] Set up monitoring
- [ ] Add rate limiting
- [ ] Configure backups
- [ ] Setup CI/CD
- [ ] Test all workflows

---

**Version**: 1.0.0
**Last Updated**: 2024
**Maintained by**: EHR Development Team
