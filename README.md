# Tamano Digital Heritage

The digital heritage archive of the Tamano family.

This website is built with plain HTML5, CSS3, and vanilla JavaScript. It does not require Eleventy, Nunjucks, Node.js, a package manager, or a build process.

## Website structure

- `index.html`: homepage
- `archives/`: archive pages
- `biography/`: biography and memoir
- `family/`: family heritage
- `projects/`: projects
- `reflections/`: reflections
- `salsila/`: family salsila
- `search/`: search page and related files
- `the-road-from-ranao/`: memoir section
- `writings/`: written works
- `assets/css/`: shared stylesheets
- `assets/js/`: shared JavaScript
- `assets/images/`: images and visual assets

Each section page is maintained as an `index.html` file in its section folder.

## Editing the website

1. Open the relevant HTML file in a code editor.
2. Make the required content or markup changes.
3. Edit the corresponding stylesheet in `assets/css/` for shared visual changes.
4. Edit the relevant script in `assets/js/` for shared interactive behavior.
5. Preview and test the affected page and its navigation links.
6. Commit and push changes to the `master` branch.

There is no build step. Edit the website files directly.

## Local preview

Open the root `index.html` in a browser. If a page uses browser features that require HTTP, preview the project with a basic local static HTTP server.

## Deployment

GitHub Actions publishes the repository root to GitHub Pages whenever changes are pushed to `master`. Check the Actions tab in GitHub to confirm that a deployment completes successfully.
