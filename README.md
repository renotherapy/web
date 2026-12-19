# Renotherapy Construction website

A responsive, SEO-ready static website built with semantic HTML, a small amount of vanilla JavaScript, and compiled Tailwind CSS.

## Commands

- `npm run build` — compile Tailwind, optimize images to WebP, and produce `dist/`.
- `npm run check` — validate HTML plus critical SEO and output requirements.
- `npm run dev` — serve the built site at `http://127.0.0.1:4173`.

The published static output is declared in `.openai/hosting.json`.

## Direct estimate enquiries

Set `ESTIMATE_FORM_ENDPOINT` to the public HTTPS URL of an estimate form owned by Renotherapy (for example, a Formspree form URL). Configure the form service to email submissions to `info@renotherapy.ca` or the business’s chosen inbox, then verify the notification with a test enquiry. The endpoint needs to accept a multipart POST from the site and return a successful HTTP status only after it accepts the enquiry. If the endpoint is on another domain, it must allow cross-origin requests from the site.

For GitHub Pages, set the repository’s Actions configuration variable `ESTIMATE_FORM_ENDPOINT` and run the Pages workflow again. For other builds, set the same environment variable before running `npm run build`. Without an endpoint, the form prepares an email draft.
