@echo off
echo ========================================
echo    Coding Ninjas Clone - Git Setup
echo ========================================
echo.

echo Initializing Git repository...
git init

echo.
echo Adding all files to staging area...
git add .

echo.
echo Creating initial commit...
git commit -m "Initial commit: Coding Ninjas Clone with React and Tailwind CSS"

echo.
echo ========================================
echo    Git repository initialized!
echo ========================================
echo.
echo Next steps:
echo 1. Go to GitHub.com and create a new repository
echo 2. Copy the repository URL
echo 3. Run the following commands:
echo.
echo    git remote add origin YOUR_REPOSITORY_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo Or run: setup-github.bat after creating the repository
echo.
pause
