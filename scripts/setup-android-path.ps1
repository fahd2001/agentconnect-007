# setup-android-path.ps1
# Usage: Open PowerShell, run: pwsh -ExecutionPolicy Bypass -File .\scripts\setup-android-path.ps1
# (Or use: powershell -ExecutionPolicy Bypass -File .\scripts\setup-android-path.ps1)

param(
  [string]$SdkPath = "C:\Users\elevesA24\AppData\Local\Android\Sdk",
  [switch]$AutoInstall
)

Write-Host "Using SDK path: $SdkPath"

if (-not (Test-Path $SdkPath)) {
  Write-Error "SDK path not found: $SdkPath. Please open Android Studio → SDK Manager and install Android SDK and Platform-Tools, then re-run this script with the correct path."
  exit 1
}

$platformTools = Join-Path $SdkPath 'platform-tools'
$emulator = Join-Path $SdkPath 'emulator'

if (-not (Test-Path $platformTools)) {
  Write-Warning "platform-tools not found in $platformTools."
  if ($AutoInstall) {
    Write-Host "Attempting to download platform-tools automatically..."
    try {
      $zip = Join-Path $env:TEMP 'platform-tools-latest-windows.zip'
      $url = 'https://dl.google.com/android/repository/platform-tools-latest-windows.zip'
      Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing
      Expand-Archive -Path $zip -DestinationPath $SdkPath -Force
      Remove-Item $zip -Force
      Write-Host "Downloaded and extracted platform-tools to $SdkPath\platform-tools"
    } catch {
      Write-Error "Auto-download failed: $($_.Exception.Message). Please install via Android Studio -> SDK Manager."
      exit 1
    }
  } else {
    Write-Error "platform-tools not found in $platformTools. Install 'Android SDK Platform-Tools' from Android Studio SDK Manager or re-run with -AutoInstall to try automatic download."
    exit 1
  }
}

# Set ANDROID_SDK_ROOT for current user
[Environment]::SetEnvironmentVariable('ANDROID_SDK_ROOT',$SdkPath,'User')

# Append to user PATH if not already present
$oldPath = [Environment]::GetEnvironmentVariable('PATH','User')
$newPaths = @($platformTools,$emulator) -join ';'
if ($oldPath -notlike "*${platformTools}*") {
  [Environment]::SetEnvironmentVariable('PATH', "$oldPath;$newPaths", 'User')
  Write-Host "Added platform-tools and emulator to PATH (User level)."
} else {
  Write-Host "platform-tools already present in PATH."
}

Write-Host "Done. Close and reopen PowerShell (or sign out/in) to apply the new PATH."
Write-Host "Then run: `Get-Command adb` and `adb version` to verify."

# Also apply to current session so user can immediately verify without reopening
$env:ANDROID_SDK_ROOT = $SdkPath
$env:PATH = $env:PATH + ";$platformTools;$emulator"

Write-Host "Applied ANDROID_SDK_ROOT and appended platform-tools/emulator to current session PATH. Verifying adb..."

try {
  $cmd = Get-Command adb -ErrorAction Stop
  Write-Host "adb command found: $($cmd.Path)"
} catch {
  Write-Warning "adb not found in current session PATH. You may need to reopen PowerShell or re-run this script as admin."
}

try {
  adb version
} catch {
  Write-Warning "adb version failed: $($_.Exception.Message)"
}

try {
  adb devices
} catch {
  Write-Warning "adb devices failed: $($_.Exception.Message)"
}