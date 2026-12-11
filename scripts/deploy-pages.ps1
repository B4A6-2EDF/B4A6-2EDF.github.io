# Builds the site and publishes the `dist` folder to the gh-pages branch.
# Usage: npm run deploy

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$repo = 'https://github.com/B4A6-2EDF/B4A6-2EDF.github.io.git'

Push-Location $root
try {
  npm.cmd run build
  if ($LASTEXITCODE -ne 0) { throw 'Build failed - nothing was deployed.' }

  $tmp = Join-Path $env:TEMP 'hookline-pages-deploy'
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
  New-Item -ItemType Directory -Path $tmp | Out-Null
  Copy-Item -Path (Join-Path $root 'dist\*') -Destination $tmp -Recurse -Force

  Push-Location $tmp
  try {
    git init -b gh-pages | Out-Null
    git add -A
    git -c user.name="Hookline" -c user.email="hello@hookline.studio" commit -m "Deploy $(Get-Date -Format 'yyyy-MM-dd HH:mm')" | Out-Null
    git push -f $repo gh-pages
  } finally {
    Pop-Location
  }
} finally {
  Pop-Location
}

Write-Host ''
Write-Host 'Deployed: https://b4a6-2edf.github.io/' -ForegroundColor Green
Write-Host 'GitHub Pages usually updates in 30-60 seconds.'
