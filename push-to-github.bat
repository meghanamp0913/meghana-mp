@echo off
set GIT="C:\Program Files\Git\cmd\git.exe"
cd /d "C:\Users\MEGHANA M P\OneDrive\Desktop\portfolio"

echo =============================================
echo   Meghana MP Portfolio - Pushing to GitHub
echo =============================================

echo.
echo [1] Initializing Git...
%GIT% init

echo.
echo [2] Setting identity...
%GIT% config user.name "Meghana MP"
%GIT% config user.email "meghanamp0913@gmail.com"

echo.
echo [3] Staging all files...
%GIT% add .

echo.
echo [4] Committing...
%GIT% commit -m "Portfolio: React + Vite, pastel design, photo, all sections"

echo.
echo [5] Setting branch to main...
%GIT% branch -M main

echo.
echo [6] Adding remote...
%GIT% remote remove origin 2>nul
%GIT% remote add origin https://github.com/meghanamp0913/meghana-mp.git

echo.
echo [7] Pushing to GitHub...
%GIT% push -u origin main --force

echo.
echo =============================================
echo   Done! Now go to Vercel and redeploy.
echo =============================================
pause
