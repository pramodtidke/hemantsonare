# Dr. Hemant Sonare website: source

Static site, no build step. Open `index.html` through any local web server. Deployment steps: see `DEPLOY.md`. Change history: `CHANGELOG.md`.

Extra root files: `404.html`, `favicon.svg`, `.nojekyll` (GitHub Pages), `_archive/` (unused media, safe to delete).

- `index.html`: markup only (homepage, `#biography`, `#global-visit`, work philosophy views, `#invite-speaker`)
- `css/`: numbered, load order matters (base, header, hero, sections, pages, accent, footer)
- `js/invite-speaker.js` + `css/19-invite-speaker.css`: the Invite as speaker page (form validation, email or WhatsApp message, reference number)
- `js/`: one file per feature, loaded in the order listed at the bottom of `index.html`
- `js/data/`: data only (image paths, icons, map geometry, visit data, `initiative-art.js` and `impact-art.js` animated illustrations)
- `assistant/`: knowledge document and optional hosted-model proxy; engine in `js/assistant.js`, facts in `js/data/assistant-kb.js`
- `assets/`: all photos as real files (people, awards, global/campus, global/visits)

Rules: keep script order; add new page styles as a new numbered CSS file; avoid `data-n`, `data-t`, `data-p` attributes and `.pc`/`.shots` classes for new features (global handlers use them).


Seen and heard (homepage): `js/gallery.js` builds the Media slider (press pages), the Gallery sliders (two rows) and the Videos cards. `js/slider.js` is the shared auto-scroll engine, `css/23-media-slider.css` its styles. Data: `js/data/media-pages.js`, `js/data/gallery-photos.js`, `js/data/videos.js`. The photo popup closes after 3 seconds (`js/timeline-people.js` and `.cd` in `css/23-media-slider.css`). Media library notes: `assets/media/README.md`.
