@echo off
echo Starting PathSeeker Application...
echo.

REM Add Node.js to PATH
set PATH=%PATH%;C:\Program Files\nodejs

echo Starting Backend API...
start "Backend API" cmd /k "cd /d %~dp0backend && node src/app.js"

echo Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo Starting Frontend...
start "Frontend" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo PathSeeker is starting up!
echo Backend API: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Please wait for both services to fully start...
echo Press any key to exit this window...
pause > nul
