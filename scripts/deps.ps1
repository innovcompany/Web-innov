[CmdletBinding()]
param(
    [string]$ProjectRoot = ''
)

$ErrorActionPreference = 'Stop'

if ([string]::IsNullOrWhiteSpace($ProjectRoot)) {
    $ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
    $ProjectRoot = Split-Path -Parent $ProjectRoot
}

$ProjectRoot = (Resolve-Path -LiteralPath $ProjectRoot).Path
$cacheRoot = Join-Path $env:LOCALAPPDATA 'Innov\web-innov'
$depsRoot = Join-Path $cacheRoot 'deps'

New-Item -ItemType Directory -Path $depsRoot -Force | Out-Null

# El espejo conserva los manifests y resuelve las dependencias fuera de OneDrive.
$manifest = Join-Path $ProjectRoot 'package.json'
$lockfile = Join-Path $ProjectRoot 'package-lock.json'

Copy-Item -LiteralPath $manifest -Destination (Join-Path $depsRoot 'package.json') -Force

if (Test-Path -LiteralPath $lockfile) {
    Copy-Item -LiteralPath $lockfile -Destination (Join-Path $depsRoot 'package-lock.json') -Force
}

Write-Host "INSTALL  $depsRoot"

Push-Location $depsRoot
try {
    npm install
    if ($LASTEXITCODE -ne 0) {
        throw "npm install falló en '$depsRoot' (exit $LASTEXITCODE)."
    }
}
finally {
    Pop-Location
}

$depsLock = Join-Path $depsRoot 'package-lock.json'
if (Test-Path -LiteralPath $depsLock) {
    Copy-Item -LiteralPath $depsLock -Destination $lockfile -Force
}

& (Join-Path $PSScriptRoot 'onedrive-cache.ps1') -ProjectRoot $ProjectRoot
