# RoccoOS website

A complete static website for **RoccoOS Nebula**, laid out like a custom-ROM project site: home, devices,
device page, downloads, install guide, changelog, blog (with RSS), FAQ, about, contribute, privacy and a 404 page.
Plain HTML, CSS and JavaScript. No build step, no frameworks, no trackers, no external fonts.
Light and dark themes, mobile friendly.

Target address: **https://nordlydev.github.io/rocco/** (a GitHub Pages *project site* in the repo `nordlydev/rocco`).

## Publish on GitHub Pages

1. Create a **public** repository named `rocco` under your account (`nordlydev`). Do not add a README or license on GitHub;
   this folder already has what it needs.
2. Upload the contents of this folder to the **root** of the repository:

   ```bash
   cd rocco
   git init -b main
   git add .
   git commit -m "RoccoOS website"
   git remote add origin https://github.com/nordlydev/rocco.git
   git push -u origin main
   ```
3. In the repo go to **Settings -> Pages -> Build and deployment**, set **Source: Deploy from a branch**,
   **Branch: `main`**, **Folder: `/ (root)`**, then **Save**.
4. After a minute or two the site is live at **https://nordlydev.github.io/rocco/**.

Your other GitHub Pages sites keep working. A project repo is served under `/rocco/` automatically, and every link in
this site is relative, so nothing needs configuring. The empty `.nojekyll` file tells GitHub to serve the files as they are.

Prefer GitHub Actions? Copy `extras/pages-workflow.yml` to `.github/workflows/pages.yml` and set
**Source: GitHub Actions** instead (step 3). You do not need both.

## What to replace before going public

| What | Where |
|------|-------|
| Download links and SHA-256 checksums (all placeholders) | `assets/js/config.js` |
| Release name, version, date | `assets/js/config.js` -> `release` |
| Logo (placeholder SVG) | `python tools/set-logo.py path/to/logo.png`, or overwrite `assets/img/logo.svg` |
| Favicon and social preview image | `assets/img/favicon.svg`, `assets/img/og.png` (1200x630) |
| Team, license wording | `about.html` |
| GitHub URL (`github.com/nordlydev/rocco`) | search & replace in the HTML if the ROM lives in another repo |
| Device status table | `device-dogo.html` (all rows say "Not yet tested") |

**Placeholder download links:** every link with `data-dl="..."` reads its target from `config.js`. While a value starts with
`#` or contains `PLACEHOLDER`, clicking it shows a "no build released yet" notice instead of downloading. Put the real
URL (for example a GitHub Releases asset) in `config.js` and it starts working everywhere, including the checksums.

## Everyday edits

* **Add a device:** add an object to `assets/js/devices-data.js`. The devices table, search and filter update by themselves.
  Copy `device-dogo.html` for its own page.
* **Add a blog post:** copy `blog-roccoaddons.html`, edit it, then add a card in `blog.html` and `index.html`, an `<item>` in
  `feed.xml` and a `<url>` in `sitemap.xml`.
* **Change the header or footer** once in `partials/header.html` / `partials/footer.html`, then run
  `python tools/update-layout.py` to copy it into every page (`--check` only reports differences).
* **Check for broken links:** `python tools/check-links.py`
* **Colours and fonts:** the variables at the top of `assets/css/style.css`.

## Preview locally

```bash
python -m http.server 8000
# open http://localhost:8000/
```

(`404.html` uses `<base href="/rocco/">` so that it works from any missing URL on the live site; it looks unstyled locally.)

## If you move to a custom domain later

Add a `CNAME` file with the domain, search & replace `https://nordlydev.github.io/rocco/` (canonical and social URLs, `sitemap.xml`,
`feed.xml`), and change `<base href="/rocco/">` in `404.html` to `<base href="/">`.
Tell search engines about the site by submitting `sitemap.xml` in Google Search Console
(a `robots.txt` only works at the root of a domain, so it is not included for the project site).

## Content notes (please keep these true)

* The site says RoccoOS is **in development** and download links are placeholders. Update the wording as things ship.
* The FAQ and blog state that Android 7.1 no longer receives security updates from Google. Keep that honesty.
* The hardware status table lists everything as "Not yet tested". Fill it in only with what you or testers verified.
* OddMarket is described as a third-party store. Check what you ship and keep the claims matched to it.
* The site is "laid out like" other ROM sites but copies none of their text, logos or artwork. Keep it that way.
* The phone picture on the home page is an illustration and is labelled as such.

## Files

```
index.html  devices.html  device-dogo.html  download.html  install.html
changelog.html  blog.html  blog-*.html  faq.html  about.html  contribute.html  privacy.html  404.html
feed.xml  sitemap.xml  .nojekyll
assets/css/style.css      assets/js/{config,devices-data,main}.js      assets/img/{logo,favicon}.svg  og.png
partials/                 header and footer shared by all pages
tools/                    check-links.py  update-layout.py  set-logo.py
extras/pages-workflow.yml optional GitHub Actions deployment
```
