@echo off
REM EHR System Quick Start Script for Windows

echo 🏥 EHR System - Quick Start Guide
echo ==================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js v14 or higher.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js detected: %NODE_VERSION%
echo.

echo 📦 Installing backend dependencies...
cd server
call npm install
cd ..

echo.
echo 📦 Installing frontend dependencies...
cd client
call npm install
cd ..\..

echo.
echo ✅ Installation complete!
echo.
echo 📝 Next Steps:
echo.
echo 1. Create .env file in server directory:
echo    server\.env.example ^> server\.env
echo.
echo 2. Seed the database (Terminal 1):
echo    cd server
echo    node seed.js
echo.
echo 3. Start the backend (Terminal 1):
echo    npm start
echo    Server will run on http://localhost:5000
echo.
echo 4. Start the frontend (Terminal 2):
echo    cd client
echo    npm start
echo    Frontend will open at http://localhost:3000
echo.
echo 🔐 Demo Credentials:
echo    Doctor: emily.johnson@hospital.com / password123
echo    Pharmacist: rachel.davis@pharmacy.com / password123
echo    Patient: john.doe@email.com / password123
echo.
