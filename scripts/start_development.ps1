$ErrorActionPreference = "Stop"
$ProjectDir = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectDir

if (-not (Test-Path ".env")) {
    Copy-Item ".env.development.example" ".env"
    exit 1
}

if (-not (Test-Path ".venv\Scripts\python.exe")) {
    exit 1
}

& ".\.venv\Scripts\python.exe" "scripts\check_deployment.py" ".env"
& ".\.venv\Scripts\python.exe" "scripts\init_database.py" "--env-file" ".env"

& ".\.venv\Scripts\python.exe" -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
