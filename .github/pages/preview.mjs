// Maakt van de bestanden van één PR een preview die los staat van de echte app.
// Gebruik: node preview.mjs <map> <pr-nummer> <commit-sha> [versie, bv. v1.90.3]
//   - index.html: eigen opslag + rood lipje "PR nn · v1.NN.x" (preview-page.js), vóór alle andere scripts
//   - sw.js: eigen caches (preview-sw.js), zodat live app en preview elkaars cache niet wissen
//   - manifest.webmanifest: andere naam, zodat je preview en echte app uit elkaar houdt
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [dir, nr, sha, verArg] = process.argv.slice(2);
if (!dir || !/^\d+$/.test(nr || '') || !/^[0-9a-f]{7,40}$/.test(sha || '')) {
    console.error('Gebruik: node preview.mjs <map> <pr-nummer> <commit-sha> [versie]');
    process.exit(2);
}
// Alleen iets als v1.90.3; al het andere wordt weggelaten (het komt in een script terecht)
const ver = /^v[0-9][0-9.]{0,15}$/.test(verArg || '') ? verArg : '';
const fill = (s) => s.replaceAll('__PR__', nr).replaceAll('__SHA__', sha.slice(0, 7)).replaceAll('__VER__', ver);
const template = (name) => fill(readFileSync(new URL(name, import.meta.url), 'utf8'));

// 1. index.html
const indexPath = join(dir, 'index.html');
let html = readFileSync(indexPath, 'utf8');
const head = /<head[^>]*>/i.exec(html);
if (!head) throw new Error('index.html heeft geen <head>');
// Liefst direct na <meta charset> (die moet vooraan blijven), maar nooit na een ander script.
let at = head.index + head[0].length;
const charset = /<meta\s+charset[^>]*>/i.exec(html);
const firstScript = html.search(/<script/i);
if (charset && charset.index > at && (firstScript < 0 || charset.index < firstScript)) at = charset.index + charset[0].length;
const shim = '\n    <script>' + template('preview-page.js') + '</script>\n    <meta name="robots" content="noindex">';
html = html.slice(0, at) + shim + html.slice(at);
html = html.replace(/<title>/i, () => `<title>PR ${nr} · `);
// Controle: het preview-script moet het eerste script zijn.
if (html.search(/<script/i) !== html.indexOf('<script>/* PR-preview')) throw new Error('preview-script staat niet vooraan');
writeFileSync(indexPath, html);

// 2. sw.js
const swPath = join(dir, 'sw.js');
if (existsSync(swPath)) writeFileSync(swPath, template('preview-sw.js') + readFileSync(swPath, 'utf8'));

// 3. manifest
const manPath = join(dir, 'manifest.webmanifest');
if (existsSync(manPath)) {
    const man = JSON.parse(readFileSync(manPath, 'utf8'));
    man.name = `${man.name || 'Tafels Oefenen'} (PR ${nr})`;
    man.short_name = `Tafels PR ${nr}`;
    writeFileSync(manPath, JSON.stringify(man, null, 2) + '\n');
}

console.log(`PR ${nr}: preview gemaakt van ${sha.slice(0, 7)}${ver ? ` (${ver})` : ''}`);
