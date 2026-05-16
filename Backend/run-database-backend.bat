@echo off
echo ========================================
echo Omniverse Database + Backend Setup
echo ========================================
echo.

echo Step 1: Checking if PostgreSQL is installed...
psql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: PostgreSQL is not installed or not in PATH
    echo Please install PostgreSQL from https://www.postgresql.org/download/windows/
    echo.
    pause
    exit /b 1
)

echo PostgreSQL found!
echo.

echo Step 2: Setting up database...
cd /d "c:\AI Chatbox\Backend"

echo Creating database and tables...
psql -U postgres -c "CREATE DATABASE omniverse_db;" 2>nul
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

if %errorlevel% neq 0 (
    echo ERROR: Database setup failed
    echo Please check your PostgreSQL installation and password
    pause
    exit /b 1
)

echo Database setup completed!
echo.

echo Step 3: Installing Node.js dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo Dependencies installed!
echo.

echo Step 4: Starting backend server...
echo ========================================
echo Backend starting on http://localhost:5000
echo Frontend should be running on http://localhost:3000
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npm start

pause
