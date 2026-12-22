# Run this script from the extracted project root after copying the converted files
# into the existing local Git repository. It removes only the retired Eleventy/Nunjucks
# source and build artifacts. The .git directory is never touched.

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$legacyPaths = @(
    "src",
    "_site",
    "node_modules",
    ".eleventy.js",
    "package.json",
    "package-lock.json",
    "update-chapter1.js",
    "update-chapter2.js",
    "update-chapter3.js",
    "update-my-life-overview.js",
    "update-navigation-enhancements.js",
    "repair-chapter3.js"
)

foreach ($relativePath in $legacyPaths) {
    $target = Join-Path $projectRoot $relativePath
    if (Test-Path -LiteralPath $target) {
        Remove-Item -LiteralPath $target -Recurse -Force
        Write-Host "Removed $relativePath"
    }
}

Write-Host "Static HTML migration cleanup complete. Your .git repository was not touched."
