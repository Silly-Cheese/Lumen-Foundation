$ErrorActionPreference = 'Stop'
$Project = 'lumen-foundation'
if (-not (Get-Command gcloud.cmd -ErrorAction SilentlyContinue)) { throw 'Install Google Cloud CLI first: https://cloud.google.com/sdk/docs/install' }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Install Node.js LTS first.' }
if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) { throw 'npm is required.' }
Write-Host 'Lumen recruitment administrator setup'
gcloud.cmd auth application-default login --project $Project
if ($LASTEXITCODE -ne 0) { throw 'Google authorization failed.' }
do {
  $email = (Read-Host 'Administrator email').Trim()
  if ($email -notmatch '^[^\s@]+@[^\s@]+\.[^\s@]+
$secret = Read-Host 'Administrator password (at least 12 characters)' -AsSecureString
if ($secret.Length -lt 12) { throw 'Use at least 12 characters.' }
$dir = Join-Path ([System.IO.Path]::GetTempPath()) ('lumen-bootstrap-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $dir | Out-Null
$ptr = [IntPtr]::Zero
Push-Location $dir
try {
  npm.cmd install --no-audit --no-fund --no-save firebase-admin
  if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
  Copy-Item (Join-Path $PSScriptRoot 'bootstrap-admin.cjs') (Join-Path $dir 'bootstrap-admin.cjs')
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
  $payload = @{email=$email;password=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)} | ConvertTo-Json -Compress
  $payload | node bootstrap-admin.cjs
  if ($LASTEXITCODE -ne 0) { throw 'Bootstrap failed. Check the error above.' }
} finally {
  $payload = $null
  if ($ptr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
  $secret.Dispose()
  Pop-Location
  Remove-Item -LiteralPath $dir -Recurse -Force
}
Write-Host 'Open https://silly-cheese.github.io/Lumen-Foundation/admin.html and verify your email if prompted.'
) { Write-Host 'Enter a valid email address.' -ForegroundColor Yellow }
} until ($email -match '^[^\s@]+@[^\s@]+\.[^\s@]+
$secret = Read-Host 'Administrator password (at least 12 characters)' -AsSecureString
if ($secret.Length -lt 12) { throw 'Use at least 12 characters.' }
$dir = Join-Path ([System.IO.Path]::GetTempPath()) ('lumen-bootstrap-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $dir | Out-Null
$ptr = [IntPtr]::Zero
Push-Location $dir
try {
  npm.cmd install --no-audit --no-fund --no-save firebase-admin
  if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
  Copy-Item (Join-Path $PSScriptRoot 'bootstrap-admin.cjs') (Join-Path $dir 'bootstrap-admin.cjs')
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
  $payload = @{email=$email;password=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)} | ConvertTo-Json -Compress
  $payload | node bootstrap-admin.cjs
  if ($LASTEXITCODE -ne 0) { throw 'Bootstrap failed. Check the error above.' }
} finally {
  $payload = $null
  if ($ptr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
  $secret.Dispose()
  Pop-Location
  Remove-Item -LiteralPath $dir -Recurse -Force
}
Write-Host 'Open https://silly-cheese.github.io/Lumen-Foundation/recruitment-admin.html and verify your email if prompted.'
)
$secret = Read-Host 'Administrator password (at least 12 characters)' -AsSecureString
if ($secret.Length -lt 12) { throw 'Use at least 12 characters.' }
$dir = Join-Path ([System.IO.Path]::GetTempPath()) ('lumen-bootstrap-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $dir | Out-Null
$ptr = [IntPtr]::Zero
Push-Location $dir
try {
  npm.cmd install --no-audit --no-fund --no-save firebase-admin
  if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
  Copy-Item (Join-Path $PSScriptRoot 'bootstrap-admin.cjs') (Join-Path $dir 'bootstrap-admin.cjs')
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
  $payload = @{email=$email;password=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)} | ConvertTo-Json -Compress
  $payload | node bootstrap-admin.cjs
  if ($LASTEXITCODE -ne 0) { throw 'Bootstrap failed. Check the error above.' }
} finally {
  $payload = $null
  if ($ptr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
  $secret.Dispose()
  Pop-Location
  Remove-Item -LiteralPath $dir -Recurse -Force
}
Write-Host 'Open https://silly-cheese.github.io/Lumen-Foundation/recruitment-admin.html and verify your email if prompted.'
