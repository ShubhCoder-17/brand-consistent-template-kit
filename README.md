# Brand-Consistent Web Page Template Kit

A responsive front-end template system for landing pages, articles and events, using one shared set of brand design tokens.

## Features
- Three reusable page layouts.
- Centralized CSS custom properties for colours, typography, spacing and layout.
- Responsive navigation and card layouts.
- jQuery-powered tabs, accordion and horizontal carousel controls.
- Semantic HTML and accessibility-minded ARIA states and visible keyboard focus.
- Non-developer publishing guide.

## Run locally
No build step required. Open `index.html` in a browser, or run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Structure
```text
assets/css/styles.css
assets/js/main.js
templates/landing.html
templates/article.html
templates/event.html
index.html
PUBLISHING-GUIDE.md
```

## Customize
1. Update the `:root` tokens in `assets/css/styles.css`.
2. Duplicate the closest layout in `templates/`.
3. Replace sample copy, metadata, links and images.
4. Follow `PUBLISHING-GUIDE.md` before publishing.

## Accessibility
This demonstrates accessibility fundamentals; it is not certified WCAG-conformant. Audit final content manually and with automated tools, including keyboard-only, screen-reader, contrast and responsive testing.

## Stack
HTML5, CSS3, JavaScript, jQuery 3.7.1.

## License
MIT. See [LICENSE](LICENSE).
