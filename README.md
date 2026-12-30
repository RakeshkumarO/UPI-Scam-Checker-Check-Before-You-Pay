# UPI Scam Checker

A privacy-first scam-awareness app built with React, JavaScript regular expressions, Tailwind CSS, and custom CSS. The checker runs entirely in the browser; it does not save or send the text you enter.

LIVE LINK  =   https://upi-scam-checker-check-before-you-p.vercel.app/check


## Run locally

1. Install Node.js 20 or newer.
2. In the project folder, run:

   ```sh
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Pages

- `/check` — Check message text, links, and UPI IDs; try scam and genuine examples.
- `/learn` — Review warning signs and take the five-question safety quiz.
- `/help` — Choose what happened and get practical next steps, including the 1930 helpline and cybercrime reporting portal.

The page navigation uses React Router. When deploying to static hosting, configure a fallback/rewrite so direct visits to `/check`, `/learn`, and `/help` serve `index.html`.

## Build and test

```sh
npm test
npm run build
npm run preview
```

`tailwind.config.js` and `postcss.config.js` configure Tailwind CSS. Scam patterns and link inspection are in `src/lib/scamDetector.js`.

The checker only spots common patterns. It cannot verify that a person, website, or UPI ID is genuine. It never asks for a PIN or OTP.
