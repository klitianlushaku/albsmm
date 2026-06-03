# Sync .env.local → Vercel (Production)
# One-time setup:
#   npm i -g vercel
#   vercel login
#   vercel link
# Then run:
#   powershell -ExecutionPolicy Bypass -File scripts/sync-vercel-env.ps1

$ErrorActionPreference = "Stop"

if (-not (Get-Command vercel -ErrorAction SilentlyContinue)) {
  Write-Host "Install Vercel CLI first: npm i -g vercel"
  exit 1
}

$envFile = Join-Path $PSScriptRoot ".." ".env.local" | Resolve-Path -ErrorAction SilentlyContinue
if (-not $envFile) {
  Write-Host ".env.local not found in project root."
  exit 1
}

Write-Host "Reading $envFile"
Write-Host "Target: Production (use vercel env ls to verify after)"
Write-Host ""

Get-Content $envFile | ForEach-Object {
  $line = $_.Trim()
  if ($line -eq "" -or $line.StartsWith("#")) { return }

  $eq = $line.IndexOf("=")
  if ($eq -lt 1) { return }

  $name = $line.Substring(0, $eq).Trim()
  $value = $line.Substring($eq + 1).Trim()

  if ($value.StartsWith('"') -and $value.EndsWith('"')) {
    $value = $value.Substring(1, $value.Length - 2)
  }

  Write-Host "→ $name"
  $value | vercel env add $name production --force
}

Write-Host ""
Write-Host "Done. Redeploy on Vercel: vercel --prod"
Write-Host "Or push to GitHub if auto-deploy is enabled."
