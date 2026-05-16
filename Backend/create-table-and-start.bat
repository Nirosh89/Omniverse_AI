@echo off
echo Creating Database Table + Starting Backend
echo ========================================
echo.

cd /d "c:\AI Chatbox\Backend"

echo Step 1: Creating database...
psql -U postgres -c "CREATE DATABASE omniverse_db;" 2>nul

echo Step 2: Creating users table...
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
"

if %errorlevel% equ 0 (
    echo Table created successfully!
) else (
    echo Table creation failed - checking if it already exists...
)

echo.
echo Step 3: Installing dependencies...
npm install

echo.
echo Step 4: Starting backend server...
echo Backend will start on http://localhost:5000
echo Frontend should be on http://localhost:3000
echo.
npm start
