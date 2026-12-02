// mayos.dev: switch tabs without reloading, and search the blog.
// Without JavaScript every link still works as a normal page.

// --- Tabs -------------------------------------------------------------------
// The tab pages (/, /projects/, /blog/) hold every tab as a panel:
// <section data-panel="/projects/">. Clicking a link to one of those addresses
// shows that panel in place and updates the address bar, so Back and Forward
// still work. Blog posts are ordinary pages, so links to them load normally.
(() => {
  const panels = new Map([...document.querySelectorAll('[data-panel]')].map(panel => [panel.dataset.panel, panel]));
  if (!panels.size) return;
  const nav = document.querySelector('.tabs');
  const tabLinks = [...nav.querySelectorAll('a')];
  const shown = [...panels.values()].find(panel => !panel.hidden);
  if (shown && !panels.has(location.pathname)) panels.set(location.pathname, shown); // e.g. /index.html

  const show = path => {
    const panel = panels.get(path);
    if (!panel) return false;
    for (const other of panels.values()) other.hidden = other !== panel;
    for (const link of tabLinks) {
      if (panels.get(new URL(link.href).pathname) === panel) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    document.title = panel.dataset.title;
    return true;
  };

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.hash || !panels.has(url.pathname)) return;
    event.preventDefault();
    if (url.href !== location.href) history.pushState(null, '', url);
    show(url.pathname);
    if (nav.getBoundingClientRect().top < 0) window.scrollTo(0, 0);
  });

  addEventListener('popstate', () => {
    if (!show(location.pathname)) location.reload();
  });
})();

// --- Blog search and topics ---------------------------------------------------
// Titles, descriptions and topics are searchable at once; the full text of every
// post loads from /blog/search.json the first time someone uses the search box.
(() => {
  const box = document.querySelector('[data-search]');
  if (!box) return;
  const input = box.querySelector('input');
  const status = box.querySelector('#search-status');
  const empty = document.querySelector('#no-results');
  const posts = [...document.querySelectorAll('#post-list [data-post]')];
  const topicLinks = [...document.querySelectorAll('.topics a')];
  const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase();
  const text = new Map(posts.map(post => [post, normalize(post.dataset.search)]));
  let topic = '';
  let loading;

  const loadFullText = () => {
    loading ??= fetch('/blog/search.json')
      .then(response => response.json())
      .then(entries => {
        for (const entry of entries) {
          const post = posts.find(item => item.dataset.url === entry.url);
          if (post) text.set(post, normalize(entry.text));
        }
        filter();
      })
      .catch(() => {});
  };

  const filter = () => {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const post of posts) {
      const matches = (!topic || post.dataset.topics.split(' ').includes(topic)) && terms.every(term => text.get(post).includes(term));
      post.hidden = !matches;
      if (matches) count++;
    }
    for (const link of topicLinks) {
      if (link.dataset.topic === topic) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    empty.hidden = count !== 0;
    status.textContent = terms.length || topic ? `${count} ${count === 1 ? 'note' : 'notes'} found` : '';
    if (location.pathname === '/blog/') {
      const url = new URL(location.href);
      for (const [key, value] of [['q', input.value.trim()], ['topic', topic]]) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (url.href !== location.href) history.replaceState(null, '', url);
    }
  };

  // Topic links in the blog tab filter the list in place instead of opening the topic page.
  for (const link of document.querySelectorAll('.panel-blog a[data-topic]')) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      topic = link.dataset.topic;
      filter();
    });
  }

  const params = new URLSearchParams(location.pathname === '/blog/' ? location.search : '');
  input.value = params.get('q') || '';
  topic = topicLinks.some(link => link.dataset.topic === params.get('topic')) ? params.get('topic') : '';
  input.addEventListener('focus', loadFullText, {once: true});
  input.addEventListener('input', () => { loadFullText(); filter(); });
  box.hidden = false;
  if (input.value) loadFullText();
  filter();
})();

// --- Notes in posts -----------------------------------------------------------
// Hovering shows a note (CSS); a click or tap keeps it open until you click
// elsewhere or press Escape.
(() => {
  const tips = [...document.querySelectorAll('.tip')];
  if (!tips.length) return;
  // A table scrolls sideways on narrow screens and would cut its notes off, so a note
  // inside a table is placed against the window: under the line, as wide as the table.
  const place = tip => {
    const table = tip.closest('table');
    if (!table) return;
    const box = tip.querySelector('.tip-box');
    const line = tip.querySelector('.tip-term').getBoundingClientRect();
    const area = table.getBoundingClientRect();
    const width = Math.min(area.width, innerWidth - 16);
    // Open on the side with more room, never over the words themselves; scroll inside if it is still too tall.
    const roomBelow = innerHeight - line.bottom - 14, roomAbove = line.top - 14;
    const below = roomBelow >= roomAbove;
    Object.assign(box.style, {position: 'fixed', right: 'auto', marginTop: '0', overflowY: 'auto', width: `${width}px`, maxHeight: `${Math.max(below ? roomBelow : roomAbove, 120)}px`, left: `${Math.min(Math.max(8, area.left), innerWidth - width - 8)}px`});
    box.style.top = `${below ? line.bottom + 6 : line.top - 6 - box.offsetHeight}px`;
  };
  const setOpen = (tip, open) => {
    tip.classList.toggle('open', open);
    tip.querySelector('.tip-term').setAttribute('aria-expanded', String(open));
    if (open) place(tip);
  };
  for (const tip of tips) {
    const term = tip.querySelector('.tip-term');
    tip.addEventListener('mouseenter', () => place(tip));
    term.addEventListener('click', () => {
      const open = !tip.classList.contains('open');
      for (const other of tips) if (other !== tip) setOpen(other, false);
      setOpen(tip, open);
    });
    term.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      term.click();
    });
  }
  document.addEventListener('click', event => {
    if (!event.target.closest('.tip')) for (const tip of tips) setOpen(tip, false);
  });
  const replace = () => { for (const tip of tips) if (tip.classList.contains('open') || tip.matches(':hover')) place(tip); };
  addEventListener('scroll', replace, {passive: true});
  addEventListener('resize', replace);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    for (const tip of tips.filter(tip => tip.classList.contains('open'))) {
      setOpen(tip, false);
      tip.querySelector('.tip-term').focus();
    }
  });
})();

// --- Verse cards --------------------------------------------------------------
// Verse links ({% bible %} in posts) carry their text, exported from
// Heritage when the site is built. Hovering one, or reaching it with the keyboard,
// shows the text in a small card; the link itself opens the passage in Heritage.
// On touch screens a tap simply follows the link.
(() => {
  const links = [...document.querySelectorAll('a[data-ref]')];
  if (!links.length) return;
  const card = document.createElement('div');
  card.className = 'verse-card';
  card.id = 'verse-card';
  card.setAttribute('role', 'tooltip');
  card.hidden = true;
  document.body.append(card);
  const paragraph = (className, ...parts) => {
    const p = document.createElement('p');
    p.className = className;
    p.append(...parts);
    return p;
  };
  const version = (name, text) => {
    const label = document.createElement('b');
    label.textContent = name;
    return paragraph('verse-card-text', label, ' ', text || 'Not in this translation.');
  };
  let timer;
  const show = link => {
    card.replaceChildren(
      paragraph('verse-card-ref', link.dataset.ref),
      ...JSON.parse(link.dataset.verses).map(row => version(row.t, row.text)),
      ...(link.dataset.note ? [paragraph('verse-card-small', link.dataset.note)] : []),
      paragraph('verse-card-small', 'Heritage Study Bible · public domain · click to open'),
    );
    card.hidden = false;
    const box = link.getBoundingClientRect();
    const left = Math.min(Math.max(8, box.left), innerWidth - card.offsetWidth - 8);
    const below = box.bottom + 8 + card.offsetHeight <= innerHeight;
    card.style.left = `${left}px`;
    card.style.top = `${below ? box.bottom + 8 : Math.max(8, box.top - card.offsetHeight - 8)}px`;
    link.setAttribute('aria-describedby', card.id);
  };
  const hide = () => {
    clearTimeout(timer);
    card.hidden = true;
    for (const link of links) link.removeAttribute('aria-describedby');
  };
  const canHover = matchMedia('(hover: hover)').matches;
  for (const link of links) {
    if (canHover) {
      link.addEventListener('mouseenter', () => { clearTimeout(timer); timer = setTimeout(() => show(link), 200); });
      link.addEventListener('mouseleave', hide);
    }
    link.addEventListener('focus', () => { if (link.matches(':focus-visible')) show(link); });
    link.addEventListener('blur', hide);
  }
  addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  addEventListener('scroll', hide, {passive: true});
})();
