param(
  [Parameter(Mandatory = $true)]
  [string]$RootPath
)

$allowed = @(".jpg", ".jpeg", ".png", ".webp", ".heic", ".HEIC")

if (-not (Test-Path -LiteralPath $RootPath)) {
  Write-Error "Path not found: $RootPath"
  exit 1
}

$folders = Get-ChildItem -LiteralPath $RootPath -Directory

foreach ($folder in $folders) {
  $files = Get-ChildItem -LiteralPath $folder.FullName -File |
    Where-Object { $allowed -contains $_.Extension } |
    Sort-Object Name |
    Select-Object -ExpandProperty Name

  $jsonPath = Join-Path $folder.FullName "index.json"
  $json = $files | ConvertTo-Json
  Set-Content -LiteralPath $jsonPath -Value $json -Encoding UTF8

  Write-Output "Updated: $jsonPath"
}

Write-Output "Done."
