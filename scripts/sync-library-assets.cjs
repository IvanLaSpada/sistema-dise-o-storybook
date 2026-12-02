const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const libraryStyles = path.join(root, 'projects', 'ds-ui', 'src', 'styles');

fs.mkdirSync(libraryStyles, { recursive: true });
for (const file of ['tokens.css', 'design-tokens.css']) {
  fs.copyFileSync(path.join(root, file), path.join(libraryStyles, file));
}

console.log('Hojas de tokens copiadas a la biblioteca Angular.');
