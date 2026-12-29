$node = Join-Path $PSScriptRoot ".tools\node-v20.18.1-win-x64"
$env:PATH = "$node;" + $env:PATH
Set-Location $PSScriptRoot
if (-not (Test-Path ".next\BUILD_ID")) {
  npm run build
}
npm start
