# Render saved Newman results as readable PNG report images.
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$results = Get-Content (Join-Path $root 'docs/postman-results.json') -Raw | ConvertFrom-Json
$folder = Join-Path $root 'docs/screenshots'
New-Item -ItemType Directory -Force $folder | Out-Null
foreach ($index in 0..($results.Count - 1)) {
    $result = $results[$index]
    $bitmap = New-Object System.Drawing.Bitmap(1000, 780)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#eef2f7'))
    $ink = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#17243a'))
    $green = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#176842'))
    $muted = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#52647e'))
    $white = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
    $graphics.FillRectangle($white, 30, 25, 940, 730)
    $small = New-Object System.Drawing.Font('Arial', 13)
    $title = New-Object System.Drawing.Font('Arial', 25, [System.Drawing.FontStyle]::Bold)
    $normal = New-Object System.Drawing.Font('Arial', 17)
    $mono = New-Object System.Drawing.Font('Consolas', 15)
    $graphics.DrawString('PORTFOLIO API  /  NEWMAN COLLECTION RUN', $small, $muted, 60, 48)
    $graphics.DrawString(("$($index + 1). " + $result.name), $title, $ink, 60, 78)
    $graphics.DrawString(($result.method + '  ' + $result.url), $normal, $ink, 60, 130)
    $graphics.DrawString(("Response  " + $result.status + ' ' + $result.statusText), $normal, $green, 60, 180)
    $body = ConvertTo-Json -InputObject $result.body -Depth 10
    $graphics.DrawString($body, $mono, $ink, 60, 220)
    $graphics.DrawString('Postman assertions', $normal, $ink, 60, 650)
    $y = 680
    foreach ($assertion in $result.assertions) {
        $label = if ($assertion.passed) { 'PASS' } else { 'FAIL' }
        $graphics.DrawString(($label + '  ' + $assertion.name), $small, $green, 60, $y)
        $y += 22
    }
    $filename = Join-Path $folder ('{0:D2}.png' -f ($index + 1))
    $bitmap.Save($filename, [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $bitmap.Dispose()
    foreach ($resource in @($ink,$green,$muted,$white,$small,$title,$normal,$mono)) { $resource.Dispose() }
}