# Run this script as ujjwal031 (repo owner) after fixing GitHub login
# Right-click PowerShell -> Run, or run in terminal:

Set-Location $PSScriptRoot

Write-Host "Current git user:" -ForegroundColor Cyan
git config user.name
git config user.email

Write-Host "`nClearing old GitHub credentials (fixes wrong account: Shivam-0803)..." -ForegroundColor Yellow
cmdkey /delete:LegacyGeneric:target=git:https://github.com 2>$null
cmdkey /delete:git:https://github.com 2>$null

Write-Host "`nPushing to https://github.com/ujjwal031/-green-guard-organics ..." -ForegroundColor Green
Write-Host "When prompted: Username = ujjwal031, Password = GitHub Personal Access Token (not account password)" -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
  Write-Host "`nSuccess! View repo: https://github.com/ujjwal031/-green-guard-organics" -ForegroundColor Green
} else {
  Write-Host "`nPush failed. Create token: GitHub -> Settings -> Developer settings -> Personal access tokens -> repo scope" -ForegroundColor Red
}
