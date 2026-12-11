Fixing npm auth & installing NativeScript CLI

This helper script removes possible expired/private auth tokens from your user `.npmrc` (backing it up first) and attempts to install `@nativescript/cli` globally. If global install fails, you can still run the app using `npx`.

Usage (from project root):

1. Run the script (recommended):

   powershell -ExecutionPolicy Bypass -File .\scripts\fix-npm-auth.ps1

2. If you prefer to only remove tokens and skip install:

   powershell -ExecutionPolicy Bypass -File .\scripts\fix-npm-auth.ps1 -NoInstall

3. After the script completes:
   - If the global install succeeded: `ns --version` should print a version.
   - If the global install failed or you prefer not to install: run the app with npx:

     npx @nativescript/cli run android

Notes:
- The script creates a backup at `%USERPROFILE%\.npmrc.bak` before modifying `.npmrc`.
- If the script needs admin rights to install globally, re-run PowerShell as Administrator.
- If you have a private registry or credentials required, consult your admin or re-login to npm:

  npm logout
  npm login
