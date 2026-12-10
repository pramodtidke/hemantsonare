# Changelog

## v0.36.0 (pre-deployment test and clean-up)

Tested: 18 routes, desktop (1440 px) and mobile (390 px), every nav link, hero buttons, theme toggle, mobile menu,
Invite form (validation, WhatsApp, e-mail), assistant chat, back-to-top, photo pop-up, global-visits map, philosophy page,
image loading, external links, horizontal overflow, JavaScript syntax and console errors.

Fixed
- `index.html` had no `<!DOCTYPE>`, `<html>`, `<head>` or `<body>`; browsers rendered it in quirks mode. Proper document structure added
  (layout checked before and after, only 2 to 3 px differences).
- Missing `lang="en"` on the page (accessibility and translation tools).
- Mobile menu: `aria-expanded` stayed `true` after a link closed the menu. Now kept in sync; Escape also closes the menu.
- No favicon (browser asked for `/favicon.ico` and got a 404). Added `favicon.svg`.
- Removed a tool-specific `claude:search` meta tag that should not ship on a live site.

Added for deployment
- `404.html` (GitHub Pages and most hosts use it for unknown URLs), `.nojekyll`, `.gitignore`.
- Meta description, Open Graph tags, theme colour, font preconnect.
- `DEPLOY.md` with GitHub Pages, Netlify, Cloudflare Pages, Vercel and cPanel steps and a go-live checklist.

Organised
- 89 unused clipping images (about 15 MB) moved from `assets/media/` to `_archive/media-future/`. Safe to delete if not needed.
