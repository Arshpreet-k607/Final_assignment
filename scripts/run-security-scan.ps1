Write-Host "Starting local security scans..." -ForegroundColor Cyan

npm run scan:npm-audit
if ($LASTEXITCODE -ne 0) {
  Write-Host "npm audit reported issues or failed." -ForegroundColor Yellow
}

npm run scan:eslint-security
if ($LASTEXITCODE -ne 0) {
  Write-Host "ESLint security checks reported issues or failed." -ForegroundColor Yellow
}

Write-Host "Scan workflow finished." -ForegroundColor Green
