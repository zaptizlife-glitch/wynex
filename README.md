# Wynex Institute website

Public website for Wynex Institute, Bengaluru. It lists 20 career sectors and 220 courses, with fees, durations, modules, practical assignments and marking. While the institute is pre-launch, every course shows **Coming soon**, and the main button is **Join the waitlist**.

Built with React 18, TypeScript, Vite, Tailwind CSS and React Router. There is no database: the whole catalogue ships as JSON in `src/data/`.

## Run it

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # production site in dist/ (includes sitemap.xml)
npm run build:preview  # one self-contained HTML file in dist-preview/
```

## Brand and design

- **Logo:** `src/assets/wynex-logo.png` (for light backgrounds) and `src/assets/wynex-logo-light.png` (for the dark footer). The icons are `public/favicon.png` and `public/apple-touch-icon.png`.
- **Colours** come from the logo: navy `#031335`, blue `#1951FE` and green `#00C992`. They are set in `tailwind.config.js`.
- **Fonts:** Outfit for headings and Hanken Grotesk for body text.
- **Motion:**
  - The hero loads in sequence, and the learning path draws itself.
  - Sections fade up once as you scroll to them, and the numbers count up.
  - The header shrinks as you scroll, and the mobile menu slides open.
  - The "Coming soon" dot pulses.
  - All motion switches off for visitors who have turned on "reduce motion" on their device.
- **Mobile:** buttons and other tap targets are at least 44px. Tables become cards on phones. Sector and course pages keep the price and the waitlist button pinned to the bottom of the screen. Tested at 360, 390, 768, 1024 and 1440 px.

## Pages

| Address | Page |
|---|---|
| `/` | Home: hero with a learning-path example, all sectors, how courses work, fee table |
| `/programs` | All 20 sectors, filter by audience, search by course name |
| `/programs/:slug` | One sector: ordered course list with price and duration, full-path fee |
| `/courses/:slug` | One course: modules with assignments, final project, marks, rubric, fee |
| `/pricing` | Fees by level and sector group, every full-path price, duration by level |
| `/how-it-works` | Submission flow, marks by level, rubric, pass and resubmission rules |
| `/about`, `/faq`, `/privacy` | Information pages |
| `/contact` | Waitlist form (takes `?course=CODE` or `?sector=CODE`) |

Old addresses (`/institutes/*`, `/test-prep/*`, `/future-skills`, `/courses`) redirect to `/programs`.

## Things to edit before going live

All of these are in `src/config/site.ts`:

- **Contact details:** `phone`, `whatsapp` and `email`. The phone and WhatsApp numbers are placeholders.
- **Launch status:** while `comingSoon` is `true`, courses show the badge and the waitlist button. Set it to `false` at launch, and the button changes to **Apply now**.
- **Waitlist form:** set `VITE_WAITLIST_ENDPOINT` in a `.env` file to a form service that accepts a JSON POST, such as Formspree or a Google Apps Script web app. Without it, the form opens the visitor's email app with the details filled in.
- **Pricing text:** `tiers`, `pricingRules` (early-bird %, path discount %, GST note, EMI note).
- **Domain:** `url` here, plus `SITE_URL` when building, so the sitemap uses your domain. Also update `public/robots.txt`.

## Fees

| Group | Beginner (7 d) | Intermediate (10 d) | Advanced (13 d) | Capstone (13 d) |
|---|---|---|---|---|
| Technology & AI | ₹3,999 | ₹6,499 | ₹9,999 | ₹11,999 |
| Professional & business | ₹3,499 | ₹5,499 | ₹8,499 | ₹9,999 |
| Communication & teaching | ₹2,999 | ₹4,499 | ₹6,999 | ₹7,999 |
| School students | ₹1,999 per 5-day course | | | |
| Parents | ₹1,499 per 5-day course | | | |

- **Early-bird:** 20% off (for example, ₹3,999 becomes ₹3,199).
- **Full sector path:** about 25% off the total of its courses.
- **GST:** all fees include GST.

Fees are written into the data by `scripts/build-data.py`. To change a fee, edit the `FEES` table in that script and run it again (see the next section).

## Updating the catalogue

`scripts/build-data.py` reads the master catalogue export (`wynex-catalogue.json`) and writes the three data files: `sectors.json`, `courses.json` and `policy.json`. Run it like this:

```bash
python3 scripts/build-data.py path/to/wynex-catalogue.json
```

## Deploying

- **Vercel:** works with no setup, because `vercel.json` already contains the SPA rewrites and redirects.
- **Netlify:** `public/_redirects` already contains the same rules.
- **Any static host:** serve `dist/`, and send every unknown path to `index.html`.
