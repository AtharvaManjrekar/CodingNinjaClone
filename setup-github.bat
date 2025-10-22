@echo off
echo ========================================
echo    Connect to GitHub Repository
echo ========================================
echo.

set /p REPO_URL="Enter your GitHub repository URL (e.g., https://github.com/username/coding-ninjas-clone.git): "

echo.
echo Adding remote origin...
git remote add origin %REPO_URL%

echo.
echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo    Successfully uploaded to GitHub!
echo ========================================
echo.
echo Your repository is now live at:
echo %REPO_URL%
echo.
echo You can now:
echo - Share your project with others
echo - Set up GitHub Pages for live demo
echo - Collaborate with other developers
echo.
pause
