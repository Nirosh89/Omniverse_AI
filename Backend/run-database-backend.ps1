# PowerShell script to set up and run database + backend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Omniverse Database + Backend Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check PostgreSQL
Write-Host "Step 1: Checking PostgreSQL installation..." -ForegroundColor Yellow
try {
    $psqlVersion = & psql --version 2>$null
    Write-Host "PostgreSQL found: $psqlVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: PostgreSQL is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install PostgreSQL from https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

# Step 2: Setup Database
Write-Host "Step 2: Setting up database..." -ForegroundColor Yellow
Set-Location "c:\AI Chatbox\Backend"

try {
    Write-Host "Creating database and tables..." -ForegroundColor Blue
    
    # Create database
    & psql -U postgres -c "CREATE DATABASE omniverse_db;" 2>$null
    
    # Create tables
    $sql = @"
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
"@
    
    & psql -U postgres -d omniverse_db -c $sql
    
    Write-Host "Database setup completed!" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Database setup failed" -ForegroundColor Red
    Write-Host "Please check your PostgreSQL installation and password" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

# Step 3: Install Dependencies
Write-Host "Step 3: Installing Node.js dependencies..." -ForegroundColor Yellow
try {
    & npm install
    Write-Host "Dependencies installed!" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

# Step 4: Start Backend
Write-Host "Step 4: Starting backend server..." -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Backend starting on http://localhost:5000" -ForegroundColor Green
Write-Host "Frontend should be running on http://localhost:3000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

& npm start
