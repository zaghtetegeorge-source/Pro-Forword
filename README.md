# ProForward Technical Services

Static multi-page website. Deploy on Vercel as a static site: no build command, output directory = root. `vercel.json` turns on clean URLs (`/about` serves `about.html`).

- Pages: `index.html`, `about.html`, `services.html`, `projects.html`, `contact.html`
- Shared styles and scripts: `assets/site.css`, `assets/site.js`
- WhatsApp number: set `WHATSAPP` at the top of `assets/site.js`
- Placeholders still to fill are marked with the `ph` class (contact details, social links, trade licence number, privacy notice, project photos and names). Photos live in `assets/img/` as WebP at 640 and 1200 px.
