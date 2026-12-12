<#
.SYNOPSIS
    Build the OHPG static site locally and deploy it to the Aliyun server.

.DESCRIPTION
    Steps:
      1. Read local.properties (server host / user / key / target dir) from repo root
      2. Run `npm run build:pages` to generate .output/public
      3. scp the build to a temp dir on the server
      4. Atomically switch the live dir (back up old, then move), avoiding half states
    Uses the OpenSSH (ssh/scp) that ships with Windows; no rsync needed.

.NOTES
    - local.properties is gitignored (holds server secrets).
    - This script contains no secrets and is safe to commit.
    - SERVER_USER needs write access to REMOTE_WEB_DIR and its parent.
#>

[CmdletBinding()]
param(
    # Skip build and deploy an existing .output/public (for debugging)
    [switch]$SkipBuild
)

$ErrorActionPreference = 'Stop'

# ---- Resolve paths ----
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
$ConfigPath = Join-Path $ProjectRoot 'local.properties'
$DistDir = Join-Path $ProjectRoot '.output/public'

# ---- Read local.properties ----
if (-not (Test-Path $ConfigPath)) {
    Write-Error "local.properties not found at $ConfigPath (see deploy/README.md)."
    exit 1
}

$config = @{}
Get-Content $ConfigPath | ForEach-Object {
    $line = $_.Trim()
    if ($line -and -not $line.StartsWith('#') -and $line.Contains('=')) {
        $idx = $line.IndexOf('=')
        $config[$line.Substring(0, $idx).Trim()] = $line.Substring($idx + 1).Trim()
    }
}

$serverHost = $config['SERVER_HOST']
$serverUser = $config['SERVER_USER']
$serverPort = if ($config['SERVER_PORT']) { $config['SERVER_PORT'] } else { '22' }
$sshKey     = $config['SSH_KEY']
$remoteDir  = $config['REMOTE_WEB_DIR']

foreach ($pair in @(@('SERVER_HOST', $serverHost), @('SERVER_USER', $serverUser), @('REMOTE_WEB_DIR', $remoteDir))) {
    if (-not $pair[1]) {
        Write-Error "local.properties missing required key: $($pair[0])"
        exit 1
    }
}

# Expand ~ to user home
function Resolve-HomePath([string]$p) {
    if ($p -like '~*') { return (Join-Path $HOME ($p.Substring(1).TrimStart('/','\'))) }
    return $p
}
$sshKeyResolved = if ($sshKey) { Resolve-HomePath $sshKey } else { $null }

# ---- Common ssh / scp options ----
$sshOpts = @('-p', $serverPort, '-o', 'StrictHostKeyChecking=accept-new')
$scpOpts = @('-P', $serverPort, '-o', 'StrictHostKeyChecking=accept-new')
if ($sshKeyResolved) {
    $sshOpts += @('-i', $sshKeyResolved)
    $scpOpts += @('-i', $sshKeyResolved)
}
$target = "$serverUser@$serverHost"

# ---- Build ----
if (-not $SkipBuild) {
    Write-Host '==> Building static site (npm run build:pages) ...' -ForegroundColor Cyan
    Push-Location $ProjectRoot
    try {
        npm run build:pages
        if ($LASTEXITCODE -ne 0) { throw "Build failed with exit code $LASTEXITCODE" }
    } finally {
        Pop-Location
    }
}

if (-not (Test-Path $DistDir)) {
    Write-Error "Build output not found: $DistDir"
    exit 1
}

# ---- Ensure .nojekyll exists (harmless for nginx; keeps artifact consistent) ----
$nojekyll = Join-Path $DistDir '.nojekyll'
if (-not (Test-Path $nojekyll)) { New-Item -ItemType File -Path $nojekyll -Force | Out-Null }

# ---- Upload to a temp dir, then atomically switch on the server ----
$stamp = Get-Date -Format 'yyyyMMddHHmmss'
$remoteTmp = "$remoteDir.tmp-$stamp"
$remoteBak = "$remoteDir.bak"

Write-Host "==> Uploading to temp dir $remoteTmp ..." -ForegroundColor Cyan
& ssh @sshOpts $target "mkdir -p '$remoteTmp'"
if ($LASTEXITCODE -ne 0) { Write-Error 'Failed to create remote temp dir'; exit 1 }

# Upload directory contents (trailing /. copies contents, not the dir itself)
& scp @scpOpts -r "$DistDir/." "${target}:$remoteTmp/"
if ($LASTEXITCODE -ne 0) { Write-Error 'scp upload failed'; exit 1 }

Write-Host '==> Switching live dir on server (atomic) ...' -ForegroundColor Cyan
$switchCmd = @"
set -e
if [ -d '$remoteDir' ]; then rm -rf '$remoteBak'; mv '$remoteDir' '$remoteBak'; fi
mv '$remoteTmp' '$remoteDir'
"@
& ssh @sshOpts $target $switchCmd
if ($LASTEXITCODE -ne 0) { Write-Error 'Remote switch failed (live dir may still be old; check the server)'; exit 1 }

Write-Host "==> Deployed: ${target}:${remoteDir} (previous version backed up at $remoteBak)" -ForegroundColor Green
