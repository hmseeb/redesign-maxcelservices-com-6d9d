# Maxcel Services website

Static HTML, CSS and JavaScript. `index.html` is the entry point; there is no build step.

- Styles: `assets/site.css`. Script: `assets/site.js`. Fonts are self-hosted in `assets/fonts/` (Sofia Sans, SIL Open Font License).
- Every form posts to LeadrVision.
- Every page has one address, without a trailing slash (`vercel.json`); canonicals and the sitemap use https://maxcelservices.com.
- `/blog` lists the six article topics from the source site. The source has no article pages behind them, so each topic links to the matching guide or service page.
