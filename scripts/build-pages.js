const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'public');
const output = path.resolve(process.env.PAGES_OUTPUT || path.join(root, '_site'));
const base = (process.env.SITE_BASE || '').replace(/\/$/, '');

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.cpSync(source, output, { recursive: true });

const indexPath = path.join(output, 'index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
fs.writeFileSync(indexPath, indexHtml.replace('<meta name="site-base" content="">', `<meta name="site-base" content="${base}">`));

const notFoundPath = path.join(output, '404.html');
const notFoundHtml = fs.readFileSync(notFoundPath, 'utf8');
fs.writeFileSync(notFoundPath, notFoundHtml.replaceAll('__SITE_BASE__', base));
fs.writeFileSync(path.join(output, '.nojekyll'), '');
console.log(`Built ${source} to ${output} for base ${base || '/'}`);
