# Iconic Türkiye — Website

Landing site for **Iconic**, a social media & creative agency in Türkiye.
*Not just media... it's Iconic.* (Zeronix — coming soon under the Iconic family.)

Static site, no build step:
- `index.html` — landing page
- `services/*.html` — one page per service (content lives in `services-data.js`, styles in `service.css`)
- `styles.css`, `script.js` — shared styles and behaviour


## Contact details used
- Phone / WhatsApp: +90 501 345 01 75
- Instagram: [@iconic_turkiye](https://www.instagram.com/iconic_turkiye)

## Features
- Languages: Türkçe / English / العربية (auto-detected, RTL for Arabic). Texts live in `I18N` (script.js) and `services-data.js`.
- Camera-shutter intro and shutter page transitions between pages.
- Hero camera HUD (REC timecode, autofocus box), gold particles, rotating headline.
- Marquee that speeds up and leans with scrolling; viewfinder hover on cards; focus-pull titles; scroll-lit text.
- WhatsApp popup (number, copy, "Contact now") instead of a contact form.
- Six service pages, each with its own animated visual.
- Respects `prefers-reduced-motion`.

## Deploy (Netlify)
Connect the GitHub repo in Netlify → *Add new site → Import from Git*. Build command: none. Publish directory: `/`.
Every push to `main` publishes automatically.
