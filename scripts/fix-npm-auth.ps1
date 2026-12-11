<#
fix-npm-auth.ps1
Removes likely expired/private auth tokens from %USERPROFILE%\.npmrc (backups the file) and attempts to install @nativescript/cli.
Usage (from project root):
  powershell -ExecutionPolicy Bypass -File .\scripts\fix-npm-auth.ps1
  or to skip install attempt: powershell -ExecutionPolicy Bypass -File .\scripts\fix-npm-auth.ps1 -NoInstall
#>
param(
  [switch]$NoInstall
)

$npmrc = Join-Path $env:USERPROFILE ".npmrc"
$backup = "$npmrc.bak"

Write-Host "Checking for $npmrc ..."
if (Test-Path $npmrc) {
  Copy-Item $npmrc $backup -Force
  Write-Host "Backup created: $backup"

  $lines = Get-Content $npmrc | ForEach-Object { $_ }
  $filtered = $lines | Where-Object { $_ -notmatch '(^\s*//|_authToken|:_authToken|:_auth|_password|npm_config_.*_auth|always-auth|_auth)'}

  if ($filtered.Count -eq $lines.Count) {
    Write-Host "No auth-like lines found in .npmrc. Leaving file as-is."
  } else {
    $filtered | Set-Content $npmrc
    Write-Host "Removed auth entries from $npmrc. Original backed up at $backup"
  }
} else {
  Write-Host ".npmrc not found at $npmrc (nothing to remove)."
}

# Ensure registry points to public npm
Write-Host "Setting npm registry to https://registry.npmjs.org/ (user-level)"
npm set registry https://registry.npmjs.org/ | Out-Null

if ($NoInstall) {
  Write-Host "Skipping installation step as requested (-NoInstall)."
  Write-Host "You can now run: npx @nativescript/cli run android"
  exit 0
}

Write-Host "Attempting to install @nativescript/cli globally... (may request elevated privileges)"
try {
  npm i -g @nativescript/cli --registry=https://registry.npmjs.org/ | Write-Host
  Write-Host "Installation attempt finished. Verify with: ns --version"
} catch {
  Write-Warning "Installation failed: $($_.Exception.Message)"
  Write-Host "If install fails, you can still run the app without a global install using npx:"
  Write-Host "  npx @nativescript/cli run android"
  exit 1
}

# Quick verification
try {
  $ns = Get-Command ns -ErrorAction Stop
  Write-Host "ns found at: $($ns.Path)"
  ns --version
} catch {
  Write-Warning "ns is not available after install. You can still use npx: npx @nativescript/cli run android"
}

Write-Host "Done."