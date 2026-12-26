@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
    echo Node.js is required. Install Node.js 22.12 or later.
    pause
    exit /b 1
)
where npm >nul 2>&1
if errorlevel 1 (
    echo npm is required. Install Node.js with npm.
    pause
    exit /b 1
)
node -e "const [major, minor] = process.versions.node.split('.').map(Number); process.exit((major === 22 && minor >= 12) || major > 22 ? 0 : 1)"
if errorlevel 1 (
    echo Node.js 22.12 or later is required.
    node --version
    pause
    exit /b 1
)
if not exist "node_modules\.bin\vite.cmd" (
    echo Installing project dependencies...
    call npm ci
    if errorlevel 1 (
        echo Installation failed. Check the Node.js version and network.
        pause
        exit /b 1
    )
)
echo Starting the Vue sample...
call npm run dev -- --open
pause
