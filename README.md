# Shrestha30.github.io

Personal website, served by GitHub Pages at https://shrestha30.github.io

Plain HTML/CSS/JS with no build step: edit a file, commit, push, and the site updates in about a minute.

## Files

| File | What it is |
|---|---|
| `index.html` | All page content. Every place to edit is marked `<!-- EDIT -->` or `[in brackets]`. |
| `css/style.css` | Styling. Colors are set at the top (`--accent`, ...). |
| `js/main.js` | Highlights the sidebar link for the section on screen. |
| `images/` | Profile photo, paper thumbnails, project images, school logos. |
| `files/CV.pdf` | Your CV (linked from the nav and profile). |

## Common edits

- **Photo:** replace `images/profile.jpg`.
- **Paper figure:** replace a `<div class="tag">...</div>` with `<img class="thumb" src="images/fig.png" alt="">`.
- **Add a news item:** copy a `<li>` inside the News `<ul class="news">`, newest first.
- **Add a paper:** copy an `<article class="pub">` block.
- **Remove a section:** delete its `<section>` and its link in the `<nav>`.

## Preview locally

    open index.html

## Publish

    git add -A && git commit -m "Update site" && git push

The first time, enable Pages under **Settings → Pages → Build from branch → `main` / root**.
