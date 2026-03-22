#!/bin/bash

# EHR System Quick Start Script

echo "🏥 EHR System - Quick Start Guide"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Check if MongoDB is available
echo "Checking MongoDB availability..."
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB found locally"
else
    echo "⚠️  MongoDB not found locally. Make sure you have:"
    echo "   - MongoDB running locally, OR"
    echo "   - MongoDB Atlas connection string in server/.env"
fi

echo ""
echo "📦 Installing backend dependencies..."
cd server
npm install
cd ..

echo ""
echo "📦 Installing frontend dependencies..."
cd client
npm install
cd ..

echo ""
echo "✅ Installation complete!"
echo ""
echo "📝 Next Steps:"
echo ""
echo "1. Start MongoDB (if using local):"
echo "   mongod"
echo ""
echo "2. IMPORTANT: Create .env file in server directory"
echo "   cp server/.env.example server/.env"
echo ""
echo "3. Seed the database (Terminal 1):"
echo "   cd server"
echo "   node seed.js"
echo ""
echo "4. Start the backend (Terminal 1):"
echo "   npm start"
echo "   Server will run on http://localhost:5000"
echo ""
echo "5. Start the frontend (Terminal 2):"
echo "   cd client"
echo "   npm start"
echo "   Frontend will open at http://localhost:3000"
echo ""
echo "🔐 Demo Credentials:"
echo "   Doctor: emily.johnson@hospital.com / password123"
echo "   Pharmacist: rachel.davis@pharmacy.com / password123"
echo "   Patient: john.doe@email.com / password123"
echo ""
