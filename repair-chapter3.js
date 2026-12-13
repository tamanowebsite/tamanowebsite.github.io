const fs = require("fs");
const path = require("path");

const root = process.cwd();
const replacements = [
  ["src/_data/pages.js", "pages.js"],
  ["src/page.njk", "page.njk"]
];

for (const [target, replacement] of replacements) {
  const targetPath = path.join(root, target);
  const replacementPath = path.join(__dirname, replacement);
  if (!fs.existsSync(targetPath)) {
    throw new Error(`Cannot find ${target}. Run this script from the project root.`);
  }
  if (!fs.existsSync(replacementPath)) {
    throw new Error(`Package is missing ${replacement}. Extract the complete ZIP first.`);
  }
}

const backupDir = path.join(root, "chapter3-repair-backup");
fs.mkdirSync(backupDir, { recursive: true });

for (const [target, replacement] of replacements) {
  const targetPath = path.join(root, target);
  const backupPath = path.join(backupDir, target.replace(/[\\/]/g, "__"));
  fs.copyFileSync(targetPath, backupPath);
  fs.copyFileSync(path.join(__dirname, replacement), targetPath);
  console.log(`Repaired ${target}`);
}

console.log("\\nChapter 3 repair installed. Original files are in chapter3-repair-backup.");
console.log("Next run: npm run build");
