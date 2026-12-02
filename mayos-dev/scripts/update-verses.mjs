// Exports the text of every {% bible %} reference in the blog posts from a local
// Heritage Study Bible checkout into src/_data/heritageVerses.json (committed, so the
// site builds without Heritage). Run it after adding or changing a reference:
//
//   npm run verses                         Heritage at ~/GitHub/heritage_study_bible
//   HERITAGE_DIR=/path/to/heritage npm run verses
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const heritage = process.env.HERITAGE_DIR || path.join(os.homedir(), 'GitHub/heritage_study_bible');
const exporter = path.join(heritage, 'scripts/export-verses.mjs');
if (!fs.existsSync(exporter)) {
  console.error(`Heritage's scripts/export-verses.mjs was not found in ${heritage}. Set HERITAGE_DIR.`);
  process.exit(1);
}
const {exportVerses} = await import(pathToFileURL(exporter).href);

// {% bible "Mark 16:9–20" %} or {% bible "17:21", "Matthew 17:21" %}: the passage is the last argument.
const refs = new Set();
const blog = path.join(root, 'src/blog');
for (const file of fs.readdirSync(blog).filter(name => /\.(md|njk)$/.test(name))) {
  const text = fs.readFileSync(path.join(blog, file), 'utf8').replace(/\{#[\s\S]*?#\}/g, '');
  for (const match of text.matchAll(/\{%-?\s*bible\s+(["'])(.*?)\1(?:\s*,\s*(["'])(.*?)\3)?\s*-?%\}/g)) refs.add(match[4] ?? match[2]);
}

const translations = ['BSB', 'KJV', 'SYNO-W', 'UKRK']; // every public-domain translation Heritage exports
let meta = exportVerses([], translations);
const passages = {};
for (const ref of [...refs].sort()) passages[ref] = Object.values(exportVerses([ref], translations).passages)[0];
const {format, source, sourceUrl, numbering} = meta;
const out = path.join(root, 'src/_data/heritageVerses.json');
fs.writeFileSync(out, JSON.stringify({format, source, sourceUrl, numbering, translations: meta.translations, passages}, null, 1) + '\n');
console.log(`Exported ${refs.size} references from ${heritage} to ${path.relative(root, out)}.`);
