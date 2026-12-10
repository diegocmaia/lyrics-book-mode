// Builds index.html (the install page) from template.html and book-mode.js.
// Run: node build.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const code = fs
  .readFileSync(path.join(dir, 'book-mode.js'), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .join('\n')
  .trim();

const url = 'javascript:' + encodeURIComponent(code);
if (/["<>&]/.test(url)) throw new Error('Bookmarklet URL contains characters unsafe for an HTML attribute');

const html = fs
  .readFileSync(path.join(dir, 'template.html'), 'utf8')
  .replace('__BM__', () => url);

fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log(`Built index.html (bookmarklet: ${url.length} characters)`);
