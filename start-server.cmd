@echo off
cd /d "%~dp0"
echo Starting math-sprint server...
echo PC:   http://127.0.0.1:8766/
echo iPad: http://172.20.69.235:8766/  (same Wi-Fi as this PC)
echo Keep this window open while studying. Press Ctrl+C to stop.
"C:\Users\LZH\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe" -m http.server 8766 --bind 0.0.0.0
