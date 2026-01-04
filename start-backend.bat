@echo off
REM AutoMart Quick Start Script for Windows

echo.
echo ========================================
echo   AutoMart - Car Selling Platform
echo   Quick Start Script
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo ✓ Node.js is installed: 
node --version
echo.

REM Check if MongoDB is running
echo Checking MongoDB connection...
cd backend
node -e "const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/automart').then(() => console.log('✓ MongoDB is running')).catch(() => console.log('✗ MongoDB not running - please start MongoDB'))" 2>nul

echo.
echo ========================================
echo   Installing Backend Dependencies
echo ========================================
echo.
call npm install

if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Backend Setup Complete!
echo ========================================
echo.
echo Starting backend server...
echo Server will run on: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev
