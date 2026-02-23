@echo off
echo Starting the Kids Blog Backend...
.venv\Scripts\python.exe -m uvicorn blog_backend.main:app --reload
pause
