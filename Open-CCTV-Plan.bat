@echo off
cd /d "%~dp0"
echo Starting CCTV Floor Planner...
echo Open: http://localhost:8765/
start "" "http://localhost:8765/"
node server.js
pause
