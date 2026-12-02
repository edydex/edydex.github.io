# mayos.dev

Oles Maiovskyi's personal website and blog. Built with Eleventy 3.1.7.

The design follows the original mayo.onl: dark background (#1b1a19), monospace text in white, tabs with a thin rule on their left, and a thin vertical rule beside each project and post. Tabs are Projects, About Me and Blog; a Reach Me footer with email, social links and RSS is on every page.

The three tab pages each carry every tab. Each tab still has its own address (`/projects/`, `/`, `/blog/`), and the server opens the right one, so the site works without JavaScript. With JavaScript, `assets/site.js` switches tabs in place without reloading, keeps Back and Forward working, and runs the blog search and topic filter. Blog posts, topic pages and the 404 page are ordinary standalone pages. No analytics, external fonts, transitions or client framework. Styles, scripts, the favicon and icons use content-hashed URL versions so a new deployment does not keep showing cached assets.

## Edit and build

Requires Node.js 20 or newer.

```sh
npm ci
npm run build
npm run check
npm run dev
```

Development preview: http://localhost:8086. Build output: `_site/`.

- `src/_includes/tabs/`: what each tab shows: `about.njk`, `projects.njk`, `blog.njk`. Tab names and addresses are in `src/_data/site.json`.
- `src/_data/projects.json`: projects. Icons live in `src/assets/project-icons/`.
- `src/_data/site.json`: email and social links (shown in the footer, which lives in `src/_includes/base.njk`).
- `src/blog/`: blog posts. To add one, create `src/blog/<address>.md` with this at the top, then write Markdown below it:

  ```
  ---
  title: Post title
  description: One or two sentences for the blog list.
  date: 2026-12-01
  topics: [Bible, Heritage]
  ---
  ```

  The post appears at `/blog/<address>/`. Layout, reading time and the blog list are automatic. `kicker:` adds a small line above the title. In posts, `{% bible "Mark 16:9–20" %}` links a passage to Heritage Study Bible (heritage.faith) and shows its KJV and BSB text in a card on hover, and `{% tip "words" %}note{% endtip %}` adds a note that shows on hover and stays open on click or tap. See `why-bibles-differ.md` for these, tables, licence labels and "not confirmed" marks.
- `src/_includes/`: the page frame (`base.njk`), post layout (`post.njk`) and post list.
- `src/assets/site.css`: all styling, with the colours at the top.
- `src/assets/site.js`: tab switching and the blog search (full text loads from `/blog/search.json` on first use).
- `src/_data/heritageVerses.json`: the verse text behind `{% bible %}` links, exported from Heritage. After adding or changing a reference, run `npm run verses`; it reads `~/GitHub/heritage_study_bible` (or `HERITAGE_DIR`) and needs that checkout's `scripts/export-verses.mjs`. The build itself does not need Heritage, and stops with a message if a reference is missing.
- `src/evidence/`: the public supporting edition of the benchmark post, copied unchanged during builds.

`npm run check` checks every local link, that each tab page carries all three tabs and opens on its own, that posts are standalone pages, and the house rules for the Bible sources post (BC/AD dates; no Khomenko, Turkoniak or Open Word Bible). It also prints how many "not confirmed" marks remain; remove one only when a primary source confirms it.

The benchmark post's charts and benchmark evidence are frozen supporting artifacts. The public edition preserves all scored prompts/answers and grading details but omits unrelated internal application records. `publication.json` describes the omissions and the original archive's hash. Updating an article does not rerun models.

`import-benchmark.py` is the one-time import from the original benchmark workspace; normal site builds do not require that workspace. To deliberately reimport revised benchmark artifacts:

```sh
python3 scripts/import-benchmark.py --source-root /path/to/original/workspace
```

## Hosting

The live site uses Cloudflare Worker `mayos-dev` with static assets. An exact `mayos.dev/*` route serves the site through the existing proxied apex records. Other DNS records and subdomains are preserved. Deployments currently use reviewed manual static uploads; GitHub automatic deployment is not connected.

The related product landing pages live in `../church-sites/` and are hosted by separate static Workers at libre.faith, libre.show, and libre.church.

To update this site, Upload the contents of `_site/`, not the source directory or `node_modules`. For a Git-connected Pages deployment, use `npm run build` and output directory `_site`; root directory is the folder containing this package.json. For Workers Static Assets, use the included Wrangler configuration.

The original mayo.onl repository and its main branch are preserved. The new source is kept separately on the `codex/mayos-dev` branch under `mayos-dev/`.

The owner's existing email remains `oles@mayo.onl`. The résumé link points to the existing public résumé; this site does not create a new email mailbox or rewrite the old website.
