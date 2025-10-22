# Connect to GitHub Repository
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Connect to GitHub Repository" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$repoUrl = Read-Host "Enter your GitHub repository URL (e.g., https://github.com/username/coding-ninjas-clone.git)"

Write-Host ""
Write-Host "Adding remote origin..." -ForegroundColor Yellow
git remote add origin $repoUrl

Write-Host ""
Write-Host "Setting main branch..." -ForegroundColor Yellow
git branch -M main

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   Successfully uploaded to GitHub!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your repository is now live at:" -ForegroundColor Cyan
Write-Host $repoUrl -ForegroundColor Blue
Write-Host ""
Write-Host "You can now:" -ForegroundColor Yellow
Write-Host "- Share your project with others" -ForegroundColor White
Write-Host "- Set up GitHub Pages for live demo" -ForegroundColor White
Write-Host "- Collaborate with other developers" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to continue"
