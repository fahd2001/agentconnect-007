# Setup Android SDK PATH (quick)

This script helps add platform-tools and emulator to your Windows user PATH.

Steps:
1. Open PowerShell.
2. From project root run:
   powershell -ExecutionPolicy Bypass -File .\scripts\setup-android-path.ps1

(If your Android SDK is in a different location, pass it as parameter:
   powershell -ExecutionPolicy Bypass -File .\scripts\setup-android-path.ps1 -SdkPath "C:\Path\To\Android\Sdk"
)

3. Close and re-open PowerShell.
4. Verify:
   Get-Command adb
   adb version
   adb devices

If `platform-tools` is missing, open Android Studio → More Actions → SDK Manager → SDK Tools and install "Android SDK Platform-Tools" and "Android Emulator".