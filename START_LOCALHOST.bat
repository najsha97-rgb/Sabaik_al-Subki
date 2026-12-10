@echo off
cd /d "%~dp0"
echo Melancarkan Sabaik al-Subki (Tahzib Mu'id al-Ni'am) PWA di http://localhost:8103 ...
start "" http://localhost:8103/
"C:\Users\pc\AppData\Local\Python\bin\python.exe" -m http.server 8103 --bind 127.0.0.1
pause