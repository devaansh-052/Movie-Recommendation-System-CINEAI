#!/usr/bin/env pwsh
# CineAI — Start both the Python backend and the Vite frontend simultaneously

$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "🎬 Starting CineAI..." -ForegroundColor Cyan

# Start the Python FastAPI backend in a new window
Write-Host "🐍 Starting Python ML backend on port 8004..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$root\backend'; uvicorn main:app --reload --port 8004"
)

# Small delay so the backend binds first
Start-Sleep -Seconds 2

# Start the Vite React frontend in a new window
Write-Host "⚡ Starting React frontend on port 5173..." -ForegroundColor Green
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$root'; npm run dev"
)

Write-Host ""
Write-Host "✅ Both servers started!" -ForegroundColor Green
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "   Backend:  http://localhost:8004" -ForegroundColor Cyan
Write-Host "   API Docs: http://localhost:8004/docs" -ForegroundColor Cyan
