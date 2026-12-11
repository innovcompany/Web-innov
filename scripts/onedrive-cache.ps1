[CmdletBinding()]
param(
    [string]$ProjectRoot = '',
    [switch]$Verify
)

$ErrorActionPreference = 'Stop'

if ([string]::IsNullOrWhiteSpace($ProjectRoot)) {
    $ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
    $ProjectRoot = Split-Path -Parent $ProjectRoot
}

$ProjectRoot = (Resolve-Path -LiteralPath $ProjectRoot).Path

# Las dependencias y la caché de build se guardan fuera de OneDrive.
# El código fuente, los assets y .git permanecen en el proyecto oficial.
$cacheRoot = Join-Path $env:LOCALAPPDATA 'Innov\web-innov'

function Get-JunctionTargets {
    param([string]$Path)

    $item = Get-Item -LiteralPath $Path -Force
    if (-not ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)) {
        return $null
    }

    return @($item.Target)
}

function Ensure-Junction {
    param(
        [string]$LinkPath,
        [string]$TargetPath
    )

    if (Test-Path -LiteralPath $LinkPath) {
        $targets = Get-JunctionTargets -Path $LinkPath

        if ($null -eq $targets) {
            throw "CONFLICTO: '$LinkPath' existe y no es un junction. No se elimina automáticamente. Detenerse."
        }

        if (-not ($targets -contains $TargetPath)) {
            throw "CONFLICTO: '$LinkPath' apunta a '$($targets -join ', ')' en lugar de '$TargetPath'. Detenerse."
        }

        Write-Host "OK       $LinkPath -> $TargetPath"
        return
    }

    New-Item -ItemType Directory -Path $TargetPath -Force | Out-Null
    New-Item -ItemType Junction -Path $LinkPath -Target $TargetPath | Out-Null
    Write-Host "CREADO   $LinkPath -> $TargetPath"
}

function Test-Junction {
    param(
        [string]$LinkPath,
        [string]$TargetPath
    )

    if (-not (Test-Path -LiteralPath $LinkPath)) {
        Write-Host "FALTA    $LinkPath"
        return $false
    }

    $targets = Get-JunctionTargets -Path $LinkPath
    if ($null -eq $targets) {
        Write-Host "REAL     $LinkPath (no es junction)"
        return $false
    }

    $ok = $targets -contains $TargetPath
    $state = if ($ok) { 'JUNCTION' } else { 'DESTINO?' }
    Write-Host ("{0,-8} {1} -> {2}" -f $state, $LinkPath, ($targets -join ', '))
    return $ok
}

New-Item -ItemType Directory -Path $cacheRoot -Force | Out-Null

$links = @(
    @{
        Link   = Join-Path $ProjectRoot 'node_modules'
        Target = Join-Path $cacheRoot 'deps\node_modules'
    },
    @{
        Link   = Join-Path $ProjectRoot '.next'
        Target = Join-Path $cacheRoot '.next'
    },
    @{
        # Permite que Node resuelva dependencias desde los bundles de .next,
        # que viven fuera del proyecto (OneDrive).
        Link   = Join-Path $cacheRoot 'node_modules'
        Target = Join-Path $cacheRoot 'deps\node_modules'
    }
)

if ($Verify) {
    $allOk = $true

    foreach ($link in $links) {
        if (-not (Test-Junction -LinkPath $link.Link -TargetPath $link.Target)) {
            $allOk = $false
        }
    }

    Write-Host "CACHE    $cacheRoot"

    if (-not $allOk) {
        exit 1
    }

    exit 0
}

foreach ($link in $links) {
    Ensure-Junction -LinkPath $link.Link -TargetPath $link.Target
}

Write-Host "CACHE    $cacheRoot"
