# Publica el sitio desde una copia limpia fuera de OneDrive.
# Con node_modules como junction, el build de OpenNext falla (no resuelve
# los paquetes opcionales del optimizador de imagenes de Next).
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$build = Join-Path $env:TEMP "innov-build"

function Invoke-Step([scriptblock]$Step) {
  & $Step
  if ($LASTEXITCODE -ne 0) { throw "Fallo el paso: $Step" }
}

if (Test-Path $build) { Remove-Item -Recurse -Force $build }
New-Item -ItemType Directory -Force $build | Out-Null

Set-Location $repo
foreach ($file in (git -c core.quotepath=off ls-files)) {
  $target = Join-Path $build $file
  New-Item -ItemType Directory -Force (Split-Path -Parent $target) | Out-Null
  Copy-Item -LiteralPath $file -Destination $target
}

# Solo variables publicas: los secretos viven en Cloudflare.
if (-not (Test-Path ".env.local")) { throw "Falta .env.local (NEXT_PUBLIC_*)." }
Get-Content ".env.local" -Encoding UTF8 | Where-Object { $_ -match "^NEXT_PUBLIC_" } |
  Set-Content (Join-Path $build ".env.production.local") -Encoding ascii

Set-Location $build
Invoke-Step { npm ci --no-audit --no-fund }
# prebuild crea las junctions de OneDrive: en la copia no hacen falta.
Invoke-Step { npm pkg delete scripts.prebuild }
Invoke-Step { npm run deploy }
Set-Location $repo
