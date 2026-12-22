$ErrorActionPreference = "Stop"

$repoRoot = (Get-Location).Path
$indexPath = Join-Path $repoRoot "salsila\index.html"
$cssPath = Join-Path $repoRoot "assets\css\loks-a-datu.css"

if (-not (Test-Path $indexPath)) { throw "Cannot find salsila\index.html. Run this script from the repository root." }
if (-not (Test-Path $cssPath)) { throw "Cannot find assets\css\loks-a-datu.css. Run this script from the repository root." }

$html = [System.IO.File]::ReadAllText($indexPath)

# Replace the existing artwork block inside the Loks a Datu feature card.
$pattern = '(?s)(<article\s+class="loks-featured-card"\s*>.*?)(<div\b[^>]*>.*?</div>)(\s*<div\s+class="loks-featured-content")'
$replacement = '$1<div class="loks-featured-art loks-featured-image">' + "`r`n" +
'  <img src="/assets/images/datu-amntak-feature.jpg"' + "`r`n" +
'       alt="Datu Amntak seated between Princess Pandango of Sawer and Princess Ayo of Linuk"' + "`r`n" +
'       loading="eager" />' + "`r`n" +
'</div>$3'

$updated = [regex]::Replace($html, $pattern, $replacement, 1)
if ($updated -eq $html -and $html -notmatch 'loks-featured-image') {
    throw "Could not locate the Loks a Datu feature card markup. No files were changed."
}
$html = $updated

# Remove duplicate stylesheet references, then ensure one reference remains.
$html = [regex]::Replace($html, '(?m)^\s*<link rel="stylesheet" href="/assets/css/loks-a-datu\.css"\s*/>\s*\r?\n', '')
$cssLink = '    <link rel="stylesheet" href="/assets/css/loks-a-datu.css" />' + "`r`n"
$anchor = '    <link rel="stylesheet" href="/assets/css/salsila-reading-window.css" />' + "`r`n"
if ($html.Contains($anchor)) {
    $html = $html.Replace($anchor, $anchor + $cssLink)
} else {
    $html = $html.Replace('</head>', $cssLink + '</head>')
}
[System.IO.File]::WriteAllText($indexPath, $html, [System.Text.UTF8Encoding]::new($false))

$css = [System.IO.File]::ReadAllText($cssPath)
$rules = @'

/* ACTUAL DATU AMNTAK PUBMAT IN THE MAIN SALSILA FEATURE CARD */
.loks-featured-image {
  padding: 0;
  min-height: 0;
  background: #173d31;
}
.loks-featured-image::before,
.loks-featured-image::after {
  display: none;
}
.loks-featured-image img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 390px;
  object-fit: cover;
  object-position: center;
}
@media (max-width: 760px) {
  .loks-featured-image img {
    min-height: 0;
    height: auto;
  }
}
'@
if ($css -notmatch '\.loks-featured-image\s*\{') {
    [System.IO.File]::AppendAllText($cssPath, $rules, [System.Text.UTF8Encoding]::new($false))
}

Write-Host "Applied the Datu Amntak feature image to salsila/index.html."
Write-Host "Updated loks-a-datu.css and removed duplicate stylesheet references."
Write-Host "The article HTML and feature image are included in this package."
