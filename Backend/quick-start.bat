@echo off
echo Quick Start - Omniverse Backend
echo ===============================
echo.
echo This script will:
echo 1. Setup PostgreSQL database
echo 2. Install dependencies  
echo 3. Start backend server
echo.
echo Make sure PostgreSQL is installed first!
echo.
pause

cd /d "c:\AI Chatbox\Backend"

echo Setting up database...
psql -U postgres -c "CREATE DATABASE omniverse_db;" 2>nul
psql -U postgres -d omniverse_db -f migrations\001_create_users_table.sql

echo Installing dependencies...
npm install

echo Starting backend server...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
npm start
