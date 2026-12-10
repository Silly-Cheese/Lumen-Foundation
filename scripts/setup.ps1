param([switch]$SkipBootstrap)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
if (-not (Get-Command firebase.cmd -ErrorAction SilentlyContinue)) { throw 'Install Firebase CLI: npm.cmd install -g firebase-tools' }
Write-Host 'Lumen Foundation — deployment setup'
Write-Host 'Before continuing: enable Email/Password Authentication, create Firestore, authorize your GitHub Pages domain.'
Write-Host 'WARNING: deploying rules replaces the default Firestore rules. Review firestore.rules first.'
if ((Read-Host 'Type DEPLOY to continue') -cne 'DEPLOY') { throw 'Deployment cancelled.' }
firebase.cmd login
if ($LASTEXITCODE -ne 0) { throw 'Firebase login failed.' }
node scripts/check-site.cjs
if ($LASTEXITCODE -ne 0) { throw 'Site checks failed.' }
node scripts/test-forms.cjs
if ($LASTEXITCODE -ne 0) { throw 'Form tests failed.' }
firebase.cmd deploy --only "firestore:rules,firestore:indexes" --project lumen-foundation
if ($LASTEXITCODE -ne 0) { throw 'Firestore deployment failed.' }
if (-not $SkipBootstrap) { & (Join-Path $PSScriptRoot 'bootstrap-admin.ps1') }
Write-Host 'Open https://silly-cheese.github.io/Lumen-Foundation/admin.html and complete email verification.'
Write-Host 'Complete the launch checklist before collecting real applications.'
