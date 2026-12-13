const fs = require('fs');
const path = require('path');

const root = process.cwd();
const basePath = path.join(root, 'src', '_includes', 'base.njk');
const mainPath = path.join(root, 'src', 'assets', 'js', 'main.js');
const cssPath = path.join(root, 'src', 'assets', 'css', 'navigation-enhancements.css');

for (const file of [basePath, mainPath]) {
  if (!fs.existsSync(file)) {
    console.error(`Required file not found: ${path.relative(root, file)}`);
    process.exit(1);
  }
}

let base = fs.readFileSync(basePath, 'utf8');
if (!base.includes('navigation-enhancements.css')) {
  const marker = '</head>';
  if (!base.includes(marker)) throw new Error('Could not find </head> in base.njk');
  base = base.replace(marker, '  <link rel="stylesheet" href="/assets/css/navigation-enhancements.css">\n' + marker);
}

const buttonMarkup = `\n  <button class="back-to-top" type="button" aria-label="Back to top" title="Back to top">\n    <span aria-hidden="true">↑</span>\n    <span class="back-to-top-label">TOP</span>\n  </button>\n`;
if (!base.includes('class="back-to-top"')) {
  const scriptMarker = '  <script src="/assets/js/main.js"></script>';
  if (!base.includes(scriptMarker)) throw new Error('Could not find main.js script reference in base.njk');
  base = base.replace(scriptMarker, buttonMarkup + scriptMarker);
}
fs.writeFileSync(basePath, base, 'utf8');

let main = fs.readFileSync(mainPath, 'utf8');
if (!main.includes('back-to-top')) {
  main += `\n\n// BACK TO TOP BUTTON\nconst backToTop = document.querySelector('.back-to-top');\n\nif (backToTop) {\n  const updateBackToTop = () => {\n    backToTop.classList.toggle('visible', window.scrollY > 350);\n  };\n\n  window.addEventListener('scroll', updateBackToTop, { passive: true });\n  updateBackToTop();\n\n  backToTop.addEventListener('click', () => {\n    window.scrollTo({ top: 0, behavior: 'smooth' });\n  });\n}\n`;
  fs.writeFileSync(mainPath, main, 'utf8');
}

console.log('Navigation enhancements installed: sticky header and back-to-top button.');
