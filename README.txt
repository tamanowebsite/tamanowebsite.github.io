DATU AMNTAK COMPLETE ARTICLE UPDATE

This package includes:
1. salsila/loks-a-datu/index.html, the complete article page.
2. assets/images/datu-amntak-feature.jpg, the pubmat extracted from page 1 of the updated DOCX.
3. Apply-Datu-Amntak-Update.ps1, which automatically updates the existing Salsila landing page feature card and CSS.

INSTALLATION
1. Extract the ZIP directly into the root of your local Tamano Digital Heritage repository, preserving folders, and allow overwrite.
2. Open PowerShell in the repository root.
3. Run:
   powershell -ExecutionPolicy Bypass -File .\Apply-Datu-Amntak-Update.ps1

The script replaces the feature artwork inside the Loks a Datu card based on the card's article wrapper, so you do not need to search for the old class name or edit HTML/CSS manually. It also removes duplicate stylesheet references.

After applying, review the Salsila page locally, then commit and push the changed files.
