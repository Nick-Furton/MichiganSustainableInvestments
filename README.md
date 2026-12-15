# Michigan Banking Initiative website

A fast, static website for the club, plus a members area where students write their own profiles and the board approves them. The public Leadership and Placements pages are rebuilt automatically from approved profiles.

## Change club facts
Open `src/data/club.ts`. Every fact (founding year, former names, dues, contact email, social links, application dates) lives there, with a short comment on each line. Save, and every page updates. An empty value hides the related part of the page.

To open applications, set `state` to `'open'`, fill `closes` (as `YYYY-MM-DD`) and `applyUrl`. For a future cycle use `'scheduled'` and `opens`.

## Swap the placeholder photo
Replace this file with your own photo, keeping the same name:
- `src/assets/placeholder/presenting-hero.jpg` (tall, about 2:3, the photo on the home page)

Then update the description (alt text) in `src/pages/index.astro` to say what the photo shows. Who We Are has no photo.

## How the site is laid out
- **Home page** (`src/pages/index.astro`): a one-screen landing page with the photo, the club name and links to the four sections. Its buttons (Apply, Contact us) appear only while applications are open or dated, or once the contact form is on. It has no site header or footer, and it is sized to fit the window without scrolling. Its styles are the `.landing` block in `src/styles/global.css`. The home photo is `src/assets/placeholder/presenting-hero.jpg`.
- **Placements page**: a wall of firm logos. The firms and groups are in `src/data/firms.ts`. The logo files are in `public/firms/`, and `public/firms/SOURCES.txt` says where each one came from. To add a firm, add its logo file and a line in `src/data/firms.ts`.
- **Contact form**: `supabase/03_contact.sql` (the database side), `src/pages/[contact].astro` (the page), `src/scripts/contact.ts` and `src/scripts/contact-send.ts` (the form). The page exists only after the SQL file has been run: each build asks the database (`scripts/prebuild.mjs`) and `src/lib/contact.ts` holds the answer. The board reads messages on the admin page, under Messages.
- **Page wording**: `docs/CONTENT.md` has the exact copy of every page.

## Preview on your computer
1. Install Node 22 or newer.
2. `npm install`
3. `npm run dev` and open the address it prints.

To see the Leadership, Placements and members pages with obviously fake people: `SAMPLE_DATA=1 npm run dev`, then add `?demo=1` to a members page address, such as `/members/profile/?demo=1`. A yellow banner marks preview data. Never publish a build made this way.

Settings that change between environments are listed in `.env.example`.

## Run the tests
- `npm test` builds the site several ways (normal, GitHub Pages sub-folder, sample data, soft launch, and against a pretend database with the contact form on and off) and checks every page. It then opens the site in a browser to check the layout, that the home page fits one screen at many window sizes, accessibility, and the contact form.
- `npm run test:db` checks the database rules (members area and contact form) on a temporary local PostgreSQL. Needs PostgreSQL installed.
- `npm run preview:shots` saves screenshots of the main pages to `_preview/`.
- `npm run build` makes the real site in `dist/`.

Going live: see `docs/SETUP.md`. Before launch: `docs/PRELAUNCH.md`.

## Search visibility

The site started hidden from search engines so the board could check it on a real address first. It was made findable on 2026-11-30: `searchVisible` is `true` in `src/data/club.ts`. Set it back to `false` to hide the site from search again. The members area is hidden from search either way.

The site is registered in Google Search Console under the site maintainer's U-M Google account, as two properties: `https://rossbankinginitiative.com/` (added 2026-12-09) and `https://michigansustainableinvestments.com/` (the site's address until December 2026, added 2026-11-30, now forwarding to the new address). Ownership of each is proved by a `google-site-verification` tag in the home page's `<head>`; the values are `googleSiteVerification` and `googleSiteVerificationOldAddress` in `src/data/club.ts`. Do not remove them. A later board can be added as an owner in Search Console under Settings > Users and permissions, or can verify with a tag of its own.

The site is also registered in Bing Webmaster Tools (added 2026-12-10, same account), proved by the `msvalidate.01` tag in the home page's `<head>` (`bingSiteVerification` in `src/data/club.ts`). Bing's index also feeds DuckDuckGo, Yahoo and Copilot.

To tell Bing and the other IndexNow search engines (Yandex, Seznam, Naver, Yep) that pages changed, run `npm run indexnow` after the change is live. It sends every page in the live sitemap. Google does not use IndexNow: for Google, open Search Console, paste the page's address into the search bar at the top and choose "Request indexing".

## Typefaces

Headings use Source Serif 4 and all other text uses Inter. Both come from npm packages (`@fontsource-variable/source-serif-4`, `@fontsource-variable/inter`) and are served from the site itself. `node scripts/make-assets.mjs` redraws the share image (`public/og.png`) with the same typefaces.
