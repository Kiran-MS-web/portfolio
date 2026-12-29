# Responsive Portfolio Website — Kiran M.S.

A responsive, static portfolio built with HTML, CSS, and vanilla JavaScript. No package installation, build step, backend, or environment file is required.

## Run locally

From the repository root, start a local static server:

```powershell
py -m http.server 8000
```

If the Python launcher is unavailable, use `python -m http.server 8000`. Open <http://localhost:8000> and stop the server with Ctrl+C.

You can also open `index.html` directly, though a local server is recommended.

## Customize

- Update page copy, social links, project labels, and the visible contact address in `index.html`.
- Set the inbox used by the contact form in `assets/js/main.js` by changing `contactEmail` from `hello@example.com` to your address. The form validates its fields and opens the visitor's email app with a prefilled message; it does not send messages from a server.
- Replace images in `assets/img/` to use your own portrait and project previews.
- Change the theme accent in `assets/css/styles.css` by adjusting `--hue` near the top.

Google Fonts and Remix Icon are loaded from CDNs, so they need an internet connection. Local layout, imagery, and navigation work without them.
