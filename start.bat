@echo off
REM CrisisAI Command Center - Windows Startup Script

echo 🚨 CrisisAI Command Center - Starting...
echo.

REM Check Python installation
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    pause
    exit /b 1
)

echo ✅ Python found
python --version

REM Navigate to backend directory
cd /d "%~dp0backend"

REM Check if virtual environment exists
if not exist "venv\" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo 📚 Installing dependencies...
python -m pip install -q --upgrade pip
pip install -q -r requirements.txt

REM Check if .env exists
if not exist ".env" (
    echo ⚙️  Creating .env from template...
    copy .env.example .env
    echo ⚠️  Please edit .env file and add your API keys if needed
)

echo.
echo ✅ Backend ready!
echo 🚀 Starting FastAPI server...
echo.
echo 📡 Backend will be available at: http://127.0.0.1:8000
echo 🖥️  Frontend will be available at: http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the backend server
python main.py

pause
