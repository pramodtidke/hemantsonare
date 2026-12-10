# Media library (press clippings)

Source: the old site, hemantsonare.com/experts.php ("Media Speak's"), captured as 8 screenshots.

- `pages/`  28 press pages, `media-page-01.jpg` to `media-page-28.jpg` (1357 px wide). These feed the Media slider on the homepage.
  Captions and order are in `js/data/media-pages.js`. To add a page: drop the JPG here and add one line to that file.
- `clips-auto/`  81 individual clippings cut automatically from the white-background pages. Rough: some are partial or headline-only.
  Not used on the site yet; kept for the future Media page. Pages with coloured collage backgrounds could not be cut automatically.
- `source-screenshots/`  the 8 original screenshots (compressed JPEG), in case a page needs to be re-cropped.

Better quality: if the client can supply the original scans, replace the files in `pages/` with the same names.
