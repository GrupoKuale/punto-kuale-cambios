# Abre el sitio en tu computadora para revisarlo antes de publicarlo.
# Uso: clic derecho > "Ejecutar con PowerShell"  (o:  .\ver-local.ps1)
$puerto = 8080
Set-Location $PSScriptRoot
Write-Host "Sitio disponible en http://localhost:$puerto  (Ctrl+C para detener)" -ForegroundColor Red
Start-Process "http://localhost:$puerto"
if (Get-Command py -ErrorAction SilentlyContinue) { py -m http.server $puerto }
elseif (Get-Command python -ErrorAction SilentlyContinue) { python -m http.server $puerto }
else { Write-Host "No se encontró Python. Instálalo desde python.org o publica el sitio en GitHub Pages." -ForegroundColor Yellow }
