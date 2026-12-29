# maxvanzandt.github.io

Source for my personal site, served by GitHub Pages at
[maxvanzandt.github.io](https://maxvanzandt.github.io).

Static HTML, CSS and a small amount of vanilla JavaScript. No build step, no
framework, nothing to install. Open `index.html` in a browser to preview changes.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Home: hero, about, currently, projects, tech stack, contact. |
| `resume.html` | Education, experience, teaching, skills, and the PDF downloads. |
| `css/style.css` | Styles, including the dark colour scheme. |
| `js/main.js` | Typewriter name, hero density curves, drawn rules, About carousel. |
| `assets/photos/` | Carousel photos and the headshot. |
| `assets/projects/` | Plot output, figures and animations from each project. |
| `assets/cv.pdf` | Full CV. |
| `assets/resume.pdf` | One-page resume. |

## Editing

Content lives directly in the two HTML files. Projects are grouped under
`<div class="project-group">`; adding one means copying an existing
`<li class="project">` block. Add `is-flipped` to put the image on the right,
and keep the alternation consistent within a group.

Project images sit best at an aspect ratio between about 1.4 and 2.6 so the
cards stay a consistent height down the page.

Colours are CSS custom properties at the top of `css/style.css`. The palette is
Okabe-Ito, the same colourblind-safe set used in the Shiny projects linked here.

**If you edit `css/style.css` or `js/main.js`, bump the `?v=` number on their
`<link>` and `<script>` tags in both HTML files.** Browsers cache them by
filename, so without that you will be served the old copy.

## Deploying

GitHub Pages serves the default branch automatically because the repository is
named `<username>.github.io`. Pushing to `main` publishes, usually within a minute.

## License

BSD 3-Clause.
