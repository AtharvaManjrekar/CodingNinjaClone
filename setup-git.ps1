# Coding Ninjas Clone - Git Setup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Coding Ninjas Clone - Git Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Initializing Git repository..." -ForegroundColor Yellow
git init

Write-Host ""
Write-Host "Adding all files to staging area..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Creating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Coding Ninjas Clone with React and Tailwind CSS"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   Git repository initialized!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to GitHub.com and create a new repository" -ForegroundColor White
Write-Host "2. Copy the repository URL" -ForegroundColor White
Write-Host "3. Run: .\setup-github.ps1" -ForegroundColor White
Write-Host ""
Write-Host "Or manually run these commands:" -ForegroundColor Yellow
Write-Host "git remote add origin YOUR_REPOSITORY_URL" -ForegroundColor Gray
Write-Host "git branch -M main" -ForegroundColor Gray
Write-Host "git push -u origin main" -ForegroundColor Gray
Write-Host ""
Read-Host "Press Enter to continue"
