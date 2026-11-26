param(
    [string]$EnvironmentFile = ".env.production.local"
)

$ErrorActionPreference = "Stop"
$ProjectDir = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectDir

if (-not (Test-Path $EnvironmentFile)) {
    exit 1
}

& ".\.venv\Scripts\python.exe" "scripts\check_deployment.py" $EnvironmentFile
& ".\.venv\Scripts\python.exe" "scripts\init_database.py" "--env-file" $EnvironmentFile
npm run build
