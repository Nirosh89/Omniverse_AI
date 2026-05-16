@echo off
echo Setting up Omniverse Backend...
echo.

echo Step 1: Installing dependencies...
cd /d "c:\AI Chatbox\Backend"
npm install
if %errorlevel% neq 0 (
    echo Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!

echo.
echo Step 2: Starting backend server...
echo Backend will start on http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
npm start

pause
