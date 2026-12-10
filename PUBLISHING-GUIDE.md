# Publishing Guide

1. Choose `templates/landing.html` for campaigns, `article.html` for editorial content, or `event.html` for event details.
2. Edit the CSS custom properties in `assets/css/styles.css` (`:root`) to update brand colours, typography, spacing and layout consistently.
3. Replace sample copy, page titles, meta descriptions, links, dates, venues and contact details before publishing.
4. Add meaningful `alt` text to informative images; use `alt=""` for decorative images.
5. Preserve semantic landmarks and heading order. Keep keyboard focus visible and test interactive components without a mouse.
6. Check contrast against WCAG 2.2 AA guidance: 4.5:1 for normal text and 3:1 for large text. Do not use colour alone to communicate meaning.
7. Tabs use tab roles and selected state; accordions use `aria-expanded` and `aria-controls`; carousel controls scroll a labelled track. Keep IDs unique when duplicating components.
8. Preview at mobile and desktop widths. Check links, metadata, browser console, keyboard navigation and image paths.

## Preview
Open `index.html` in a browser or run `python -m http.server 8000` and visit `http://localhost:8000`.

## Dependencies
jQuery 3.7.1 is loaded from the official CDN for interactive enhancements. A network connection is needed for those components; content remains readable without JavaScript.
