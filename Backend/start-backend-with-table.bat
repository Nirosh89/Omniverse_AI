@echo off
title Omniverse Backend Setup
color 0A

echo ========================================
echo    OMNIVERSE BACKEND SETUP
echo ========================================
echo.
echo This will:
echo 1. Create database (if needed)
echo 2. Create users table
echo 3. Start backend server
echo.
echo Backend will run on: http://localhost:5000
echo Frontend should be: http://localhost:3000
echo.
echo Press any key to continue...
pause > nul

cd /d "c:\AI Chatbox\Backend"

echo.
echo [1/3] Creating database...
psql -U postgres -c "CREATE DATABASE omniverse_db;" 2>nul
echo Database created/verified!

echo.
echo [2/3] Creating users table...
psql -U postgres -d omniverse_db -c "
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
" 2>nul
echo Users table created!

echo.
echo [3/3] Starting backend server...
echo ========================================
echo SERVER STARTING...
echo API: http://localhost:5000
echo Frontend: http://localhost:3000
echo Press Ctrl+C to stop
echo ========================================
echo.

npm install > nul 2>&1
npm start
