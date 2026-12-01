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

  // Posts: {% bible "Mark 16:9–20" %} links a reference to BibleGateway, KJV beside NRSVUE.
  // A second argument changes what is opened: {% bible "17:21", "Matthew 17:20-21" %}.
  const escapeHtml = text => String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  config.addShortcode('bible', (label, passage = label) =>
    `<a href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(passage.replace(/–/g,'-'))}&amp;version=KJV;NRSVUE">${escapeHtml(label)}</a>`);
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
