# Express Towing Services — React website

A responsive, single-page React website built with Vite.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

Vite creates a `dist` folder. Deploy the project to Vercel by importing its Git repository, or use the Vercel CLI.

## Before publishing

Update the placeholders in `src/App.jsx`:
- `PHONE_DISPLAY` and `PHONE_LINK`
- `info@example.com` in the contact form
- Company name / logo
- Service area wording
- Sample review (replace with a genuine review)
- Service descriptions to match the services actually offered

The contact form currently opens the visitor's email app. It is a starter interaction, not a server-backed form. For production, connect a form service or backend endpoint.

The hero image is a crop from the supplied design reference. Replace `public/images/towing-hero.jpg` with a licensed photo of the company's actual tow truck for the final website.
