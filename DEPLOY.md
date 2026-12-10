# Deploying this website

The site is plain HTML, CSS and JavaScript. There is no build step. All paths are relative, so it works at a domain root
(`https://example.com/`) and in a sub-folder (`https://username.github.io/repo-name/`). Pages are hash routes
(`#biography`, `#global-visit`, ...), so no server rewrite rules are needed anywhere.

## GitHub Pages
1. Create a new repository on GitHub (for example `dr-hemant-sonare`).
2. Upload the **contents** of this folder (so `index.html` is at the top level of the repo), or use git:
   `git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
3. Repository **Settings > Pages > Build and deployment**: Source = "Deploy from a branch", Branch = `main`, folder = `/ (root)`. Save.
4. After about a minute the site is live at `https://<username>.github.io/<repo-name>/`.
5. Custom domain: Settings > Pages > Custom domain, then add the DNS records GitHub shows. Tick "Enforce HTTPS".

## Other hosts
- **Netlify / Cloudflare Pages / Vercel**: drag and drop the folder (or connect the repo). Build command: none. Output directory: `/` (root).
- **cPanel / shared hosting**: upload the folder contents into `public_html/` (or a sub-folder) with File Manager or FTP.

## Go-live checklist (when the demo becomes the real site)
1. In `index.html` delete the line `<meta name="robots" content="noindex,nofollow">` so Google can index the site.
2. In `index.html` set `og:image` to a full URL, e.g. `https://yourdomain.com/assets/hemant-portrait.jpg`, and add
   `<link rel="canonical" href="https://yourdomain.com/">`.
3. Pages marked "Soon" in the menu (Work, Awards, Media, Blog, Consultancy, Contact) are placeholders by design.
4. Invite form: it only prepares a message and opens e-mail (taichairman@gmail.com) or WhatsApp (98609 30380). Nothing is stored on a server.
5. Assistant: works offline from `js/data/assistant-kb.js`. `assistant/worker.js` is an optional hosted-model proxy and is not needed to run the site.
6. Delete `_archive/` if the extra press clippings are not needed (saves about 15 MB).

## Local preview
`python3 -m http.server 8000` in this folder, then open http://localhost:8000
(Opening `index.html` by double-click also works for most pages.)
