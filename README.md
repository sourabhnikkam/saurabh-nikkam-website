# Saurabh Nikkam: personal website

A static portfolio site (plain HTML, CSS and JavaScript, no build step).

- `index.html`: page structure
- `styles.css`: all styling (light and dark mode)
- `script.js`: content (proof of work, testimonials, brands) and behaviour. Contact details live in `CONFIG` at the top
- `assets/`: photos and logos

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 5173
```

Then visit http://localhost:5173.

## Common edits

- **Email, WhatsApp, booking link:** `CONFIG` at the top of `script.js`
- **Testimonials:** `TESTIMONIALS` in `script.js`
- **Brand logos:** `BRANDS` in `script.js` (files in `assets/logos/wall/`)
- **Tabs shown:** `TAB_IDS` in `script.js`
