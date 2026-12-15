# Pinda Foods landing page

Coming-soon page for [Pinda Foods](https://pindafoods.com), built with Next.js.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What it is |
| --- | --- |
| `content/landing.html` | All page markup (sections, inline SVG stamps, order slip) |
| `app/globals.css` | All styles |
| `public/landing.js` | Animations, nut physics, recipe glass, order slip logic |
| `public/img`, `public/fonts` | Images and self-hosted fonts (Archivo, Caveat) |
| `app/api/enquiry/route.ts` | Order slip endpoint |

## Order slip emails

The order slip posts to `/api/enquiry`, which emails the team through [Resend](https://resend.com).
Copy `.env.example` to `.env.local` (or add the same variables in Vercel):

- `RESEND_API_KEY` – your Resend API key
- `ENQUIRY_TO` – where slips go (default `info@pindafoods.com`)
- `ENQUIRY_FROM` – sender, on a domain verified in Resend

Until `RESEND_API_KEY` is set, the form still works: it opens the visitor's email app with the slip filled in, addressed to info@pindafoods.com.

## Deploy

Import the repo in Vercel (framework preset: Next.js), add the environment variables above, and point pindafoods.com at it.
