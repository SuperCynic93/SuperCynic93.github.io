# Antonio Rios-Tous — Personal Portfolio (COP3835 Final Project)

A responsive, accessible personal portfolio built with HTML5, CSS3, and vanilla JavaScript and published with GitHub Pages.

## Live website and repository

- **GitHub Repository URL:** https://github.com/SuperCynic93/SuperCynic93.github.io
- **Published Website URL:** https://SuperCynic93.github.io/

## Project overview

The site introduces me, presents my skills and interests, shows a JavaScript-generated gallery of projects, and includes a validated contact form. It was designed mobile-first for phones (~375px) and enhanced with `min-width` media queries for tablet (768px) and desktop (1100px+).

## Technologies

- **HTML5:** semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, structured skills table, accessible form
- **CSS3:** external `style.css`, custom properties for light/dark themes, Flexbox (navigation, buttons, filters), CSS Grid (hero, About cards, project gallery), mobile-first media queries, `prefers-reduced-motion` support
- **JavaScript:** external `script.js` using `const`/`let`, reusable functions, event listeners, DOM manipulation, `JSON.stringify()`/`JSON.parse()`, and `localStorage`
- **Git and GitHub Pages:** version control and deployment from the `main` branch, `/(root)` folder

## Features

| Feature | How it works |
|---|---|
| Responsive dropdown navigation | On phones, a **Menu** `<button>` with `aria-expanded` and `aria-controls` opens and closes the links. It works by touch, mouse, and keyboard (Enter/Space to toggle, Escape to close and return focus). On tablet and desktop the links show as a horizontal bar. |
| Dark/light theme toggle | A button with `aria-pressed` switches themes; the choice is saved and restored on the next visit. |
| JavaScript project gallery | Projects live in an array of objects in `script.js`. A loop builds each card with `createProjectCard(project)`. Filter buttons (All, Web, IT systems, Writing) re-render the gallery. |
| JSON demonstration | `JSON.stringify()` displays the project data in the "View the project data as JSON" panel and saves the chosen filter; `JSON.parse()` restores it on reload. |
| Contact form validation | HTML5 attributes (`required`, `minlength`, `maxlength`, `pattern`, `type="email"`) plus JavaScript checks. Errors appear as text next to each field and in a linked summary at the top of the form; a success message appears when the form is valid. No data is sent to a server. |
| Accessibility | Skip link, visible focus outlines, labels on every field, `aria-invalid` and `aria-describedby` on errors, 44px+ touch targets, sufficient contrast in both themes, meaning never shown by color alone. |
| Performance and SEO | Optimized JPG images (all under 260 KB, project images under 25 KB), width/height attributes to prevent layout shift, lazy-loaded gallery images, no external fonts or libraries, descriptive title and meta description. |

## File structure

```
SuperCynic93.github.io/
├── index.html
├── style.css
├── script.js
├── README.md
├── github_links.txt
├── images/            profile.jpg, project1.jpg – project4.jpg
├── wireframes/        low_fidelity.jpg, high_fidelity.jpg
└── documentation/     performance_report.pdf, usability_testing.pdf
```

## How to run locally

1. Download or clone the repository.
2. Open `index.html` in a web browser. No build step or server is required.

## Testing

- Checked at approximately 375px, 768px, and 1280px widths with no horizontal scrolling or clipped content.
- Mobile menu tested with mouse clicks, touch-equivalent clicks, and keyboard (Tab, Enter, Escape).
- Contact form tested with empty, invalid, and valid input.
- Lighthouse results and two-browser testing are in `documentation/performance_report.pdf`.
- Usability test observations are in `documentation/usability_testing.pdf`.

## Author

Antonio Rios-Tous — Information Technology student, COP3835 Modern Web Design & Frontend Development.
