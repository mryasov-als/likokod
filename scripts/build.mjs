import assert from 'node:assert/strict';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { Script } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (name, encoding) => readFile(new URL(name, root), encoding);
const catalogDirectory = new URL('src/catalog/', root);
const catalogFiles = (await readdir(catalogDirectory)).filter(name => name.endsWith('.mjs')).sort();
const catalog = await Promise.all(catalogFiles.map(name => readFile(new URL(name, catalogDirectory), 'utf8')));
const [figures, engine, png, template, css, latin, cyrillic, license, ui] = await Promise.all([
  read('src/figures.mjs', 'utf8'),
  read('src/engine.mjs', 'utf8'),
  read('src/png.mjs', 'utf8'),
  read('src/demo.html', 'utf8'),
  read('src/demo.css', 'utf8'),
  read('src/assets/manrope-latin.woff2'),
  read('src/assets/manrope-cyrillic.woff2'),
  read('src/assets/manrope.OFL.txt', 'utf8'),
  read('src/demo-ui.js', 'utf8')
]);

const generator = [figures, ...catalog, engine, png].map(source => source.trimEnd()).join('\n\n') + '\n';
const apiNames = [];
const browserSource = generator.replace(/^export ((?:async )?(?:function|const) ([A-Za-z_$][\w$]*))/gm,
  (_, declaration, name) => {
    apiNames.push(name);
    return declaration;
  });
const browserScript = `(function () {\n'use strict';\n\n${browserSource}\nwindow.Likokod = { ${apiNames.join(', ')} };\n})();\n`;
new Script(browserScript, { filename: 'likokod.js' });
await Promise.all([
  writeFile(new URL('likokod.mjs', root), generator, 'utf8'),
  writeFile(new URL('likokod.js', root), browserScript, 'utf8')
]);

if (!process.argv.includes('--engine-only')) {
  const style = css
    .replace('%%FONT_LATIN%%', latin.toString('base64'))
    .replace('%%FONT_CYRILLIC%%', cyrillic.toString('base64'));
  const javascript = generator + '// --- Демо ---\n' + ui.trimEnd();
  assert.doesNotMatch(javascript, /<\/script/i);
  const output = template
    .replace('%%FONT_LICENSE%%', () => license.trimEnd())
    .replace('%%CSS%%', () => style.trimEnd())
    .replace('%%JAVASCRIPT%%', () => javascript);
  assert.doesNotMatch(output, /%%[A-Z_]+%%/);
  await writeFile(new URL('index.html', root), output, 'utf8');
}
