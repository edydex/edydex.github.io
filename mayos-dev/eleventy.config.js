import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const stripTags = html => String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export default function (config) {
  // Adds ?v=<hash> to files in /assets/ so a new deployment never shows stale CSS, JS or icons.
  config.addFilter('assetUrl', value => {
    if (!String(value).startsWith('/assets/')) return value;
    const source = new URL(`./src${value}`, import.meta.url);
    const version = createHash('sha256').update(readFileSync(source)).digest('hex').slice(0, 12);
    return `${value}?v=${version}`;
  });
  config.ignores.add('src/evidence/**');
  config.addPassthroughCopy({'src/assets':'assets','src/resume.pdf':'resume.pdf','src/evidence':'evidence','src/_headers':'_headers','src/_redirects':'_redirects'});
  config.addFilter('dateLabel', date => new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date)));
  config.addFilter('rssDate', date => new Date(date).toUTCString());
  config.addFilter('isoDate', date => new Date(date).toISOString());
  config.addFilter('searchText', stripTags);
  // "4 min read", counted from the rendered post (about 200 words a minute).
  config.addFilter('readingTime', html => `${Math.max(1, Math.round(stripTags(html).split(' ').length / 200))} min read`);
  config.addFilter('absolute', path => new URL(path,'https://mayos.dev').href);
  config.addFilter('json', data => JSON.stringify(data));

  // Posts: {% bible "Mark 16:9–20" %} links a passage to Heritage Study Bible and carries its
  // text for the hover card (assets/site.js). A second argument sets the passage when the
  // visible words are shorter: {% bible "17:21", "Matthew 17:21" %}.
  // A post picks the card's translations in its front matter, e.g. "verseCards: [BSB, UKRK]"
  // (BSB, KJV, SYNO-W, UKRK); default BSB. If none of them has the verse, the card shows the KJV.
  // The text comes from src/_data/heritageVerses.json; run "npm run verses" after adding a reference.
  const escapeHtml = text => String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const versesFile = new URL('./src/_data/heritageVerses.json', import.meta.url);
  const shorten = (text, max = 200) => text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max))} …`;
  const cardText = entry => entry && entry.verses.length ? shorten(entry.verses.map(verse => verse.bracketed || verse.text).join(' ')) : '';
  config.addShortcode('bible', function (label, passage = label) {
    const data = JSON.parse(readFileSync(versesFile, 'utf8'));
    const found = data.passages[passage];
    if (!found) throw new Error(`"${passage}" is not in src/_data/heritageVerses.json. Run "npm run verses".`);
    let ids = this.ctx?.verseCards || ['BSB'];
    for (const id of ids) if (!found.texts[id]) throw new Error(`verseCards: unknown translation ${id} (use BSB, KJV, SYNO-W or UKRK).`);
    if (!ids.some(id => cardText(found.texts[id])) && !ids.includes('KJV')) ids = [...ids, 'KJV'];
    const rows = ids.map(id => ({t: data.translations[id].abbr, text: cardText(found.texts[id])}));
    const notes = [...new Set(ids.flatMap(id => Object.values(found.texts[id].notes || {})))];
    return `<a href="${found.url}" data-ref="${escapeHtml(found.reference)}" data-verses="${escapeHtml(JSON.stringify(rows))}"${notes.length ? ` data-note="${escapeHtml(notes.join(' '))}"` : ''}>${escapeHtml(label)}</a>`;
  });
  // Posts: {% tip "words in the text" %}note shown on hover, kept open on click{% endtip %}
  let tips = 0;
  config.addPairedShortcode('tip', (note, label) => {
    const id = `tip-${++tips}`;
    return `<span class="tip"><span class="tip-term" role="button" tabindex="0" aria-expanded="false" aria-controls="${id}">${escapeHtml(label)}</span><span class="tip-box" id="${id}" role="note">${note.trim()}</span></span>`;
  });
  config.addCollection('posts', api => api.getFilteredByTag('post').sort((a,b)=>b.date-a.date));
  config.addCollection('topics', api => [...new Set(api.getFilteredByTag('post').flatMap(post=>post.data.topics||[]))].sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})));
  return {dir:{input:'src',includes:'_includes',data:'_data',output:'_site'},markdownTemplateEngine:'njk',htmlTemplateEngine:'njk'};
}
