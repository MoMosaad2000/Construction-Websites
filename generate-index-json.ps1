# سكريبت باورشيل لإنشاء ملف index.json لكل فولدر صور مشروع
param(
    [string]$Root = "W:\\project-images"
)

Get-ChildItem -Path $Root -Directory | ForEach-Object {
    $folder = $_.FullName
    $images = Get-ChildItem -Path $folder -File | Where-Object {
        $_.Extension -match "jpg|jpeg|png|webp|heic"
    } | Sort-Object Name | Select-Object -ExpandProperty Name
    
    $json = @{ images = $images } | ConvertTo-Json -Depth 2
    $json | Out-File -Encoding UTF8 -FilePath (Join-Path $folder 'index.json')
    Write-Host "index.json created for $($folder)"
}
Write-Host "All done!"