# Tamano Digital Heritage

A static website built with HTML5, CSS3, and vanilla JavaScript.

## Apply this migration to the existing local Git repository

1. Extract this ZIP into `D:\GitHub\tamano-digital-heritage`, allowing the converted files to overwrite existing files.
2. Open PowerShell in the project folder.
3. Run ` powershell -ExecutionPolicy Bypass -File .\apply-static-migration.ps1 `.
4. Review the changed files, then commit and push to `master`.

The cleanup script removes the retired Eleventy/Nunjucks source, build output, dependencies, and helper scripts. It does not touch `.git`.

## Editing the website

- Each page is an `index.html` file inside its section folder.
- Shared styling is in `assets/css/`.
- Shared interactions are in `assets/js/`.
- Images and icons are in `assets/images/`.
- Edit the relevant HTML file directly. There is no build command, package manager, or framework.

## Local preview

Open the root `index.html` in a browser, or serve this folder with any basic static HTTP server.

## Deployment

GitHub Actions publishes the repository root to GitHub Pages whenever changes are pushed to `master`.
