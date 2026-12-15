# MBI website: content spec

In December 2026 the club was renamed from Michigan Sustainable Investments (MSI) to Michigan Banking Initiative (MBI), and the site was restyled and reworded for a banking club. From December 9 to 15 the site carried the name Ross Banking Initiative (RBI); the University then approved Michigan Banking Initiative. See "The briefly used name" below. This document was updated on 2026-12-15.

Wording below is final. The lines that were drafted from the club's public description were confirmed on
2026-11-30, before the site was made findable in search (they are listed in `docs/PRELAUNCH.md`).
Facts live in ONE file (`src/data/club.ts`) so the board can change them without touching page code.

## Voice rules (apply to every string on the site)

- Short, present-tense sentences. One checkable fact per sentence where possible.
- No invented numbers, placements, rankings or superlatives. If a fact is unknown, leave the element out.
- Never use: empower, unlock, elevate, journey, vibrant, passionate, delve, foster, comprehensive, cutting-edge,
  world-class, "not just X but Y". No exclamation marks.
- Always "Michigan Banking Initiative (MBI)" on first mention per page; never "MBI" alone in a title tag.
- The University is named only after the club name ("… at the University of Michigan"). No Block M, no U-M logo.

## The briefly used name (temporary)

From December 9 to 15, 2026 the site, and some members' résumés, carried the name Ross Banking Initiative (RBI). Someone who looks that name up should learn that it is the same club. Until January 31, 2027 (`briefName.until` in `src/data/club.ts`, the last day it shows, Ann Arbor time), the site says so in four places and nowhere else:

- The footer line ends with `Briefly known as Ross Banking Initiative (RBI) in December 2026.`
- A short page at `/ross-banking-initiative/` (`src/pages/[former].astro`). Title: `Ross Banking Initiative (RBI) is now Michigan Banking Initiative`. H1: `Ross Banking Initiative`. Lead: `Ross Banking Initiative (RBI) is now Michigan Banking Initiative (MBI).` Two paragraphs: `In December 2026 the club went by Ross Banking Initiative for a short time before it took the name Michigan Banking Initiative. The two names refer to the same student club at the University of Michigan's Ross School of Business, with the same board, members and programs.` and `A résumé, application or message that mentions Ross Banking Initiative or RBI refers to this club. To read about it, see Who We Are and Leadership.` The page is in the sitemap and in `llms.txt`. It is not in the menu and no page links to it.
- The Organization data on the home page lists both forms under `alternateName`.
- `llms.txt` has an `Also known as` fact and a link to the page.

The name does not appear on the home page, in any other page's title or description, or in the logo.

**Takedown.** The board asked for all four to come down in late January 2027. Nobody has to do anything: the site rebuilds itself every 6 hours, and the first rebuild after January 31 (about 1:20 AM Ann Arbor time on February 1) leaves out the page, the footer sentence, the extra names and the `llms.txt` lines. The page's address then shows the site's "Page not found" page. To move the date, change `until`. To remove everything at once, set `briefName.name` to `''`. One catch: GitHub stops a public repository's scheduled rebuilds after 60 days without a commit; the last commit before the takedown was on 2026-12-15, so the rebuilds run until about 2027-02-13, which covers it. The test suite builds the site as it will look on January 31 and on February 1 and checks both.

## Global

- Site name: `Michigan Banking Initiative`
- Descriptor: `A student club at the Ross School of Business that prepares University of Michigan students for careers in banking and finance.`
- Header (every page except the home page): the logo (links home), five tabs `Who We Are` · `Placements` · `Leadership` · `Recruitment` · `Member Sign-In` (→ /members/), and at most one button. The tabs all look the same; Member Sign-In is the last one and stays marked as the current tab on every members page. The button is `Apply` (→ /recruitment/) while applications are open or scheduled (`applyOffered()` in `src/data/club.ts`); otherwise `Contact` (→ /contact/) when the contact form is switched on; otherwise there is no button. The tab list is `src/lib/nav.ts`.
- Footer (every page except the home page): one line of text and nothing else, small, in a faint grey, starting at the left margin: `Founded in 2019 as the Michigan Impact Investing Symposium. Renamed Michigan Sustainable Investments in 2024 and Michigan Banking Initiative in 2026. Briefly known as Ross Banking Initiative (RBI) in December 2026.` The sentences run on with an ordinary space between them, and the last one is there only while `briefName` is filled in (see "The briefly used name" below). The line is built by `historyLine()` in `src/data/club.ts`. It is there mainly so search engines and AI assistants can connect the club's names. No logo, no links, no other sentence. On a short page (Member Sign-In, the 404 page) the footer sits at the bottom of the screen, not straight under the content. **The club's history lives here, and in the Organization data for search engines. Pages do not repeat it.** Never write that the club is not an official unit of the University (the tests keep that wording out).
- The old sustainability wording (sustainable investing, impact, green bonds, ESG, climate, the Symposium) must not appear on any page outside that one history line. The test suite checks this on every page.
- The footer has no links. Every link it used to hold is in the header.
- There is no Privacy page. It was removed on purpose in November 2026, along with every link to it. The test suite checks that the page and its links stay out.
- **Say each fact once.** A fact (the speaker firms, the list of instruments, the club's history, the club's standing at Ross, a sign-in sentence) is written in one place and not repeated on the same page or across pages. The test suite checks the main ones. Wording removed on purpose (for example `Who has spoken at MBI`, `Common questions`, `Contact details will be posted here`, `does not speak for it`) is checked to stay out.
- Placeholder photo: only the home page has one (`src/assets/placeholder/presenting-hero.jpg`). Alt text: `A presenter in a dark suit points to a slide while an audience looks on.` (No caption. Never describe the people as MBI members.)


## Look

- Four typefaces, each with one job. The logo's wordmark is Cinzel (as in the brand kit). Headings and people's names are DM Serif Display. Reading text is Times New Roman, which every computer already has. Menus, buttons, labels and forms are Inter. Cinzel, DM Serif Display and Inter are part of the site's own files; nothing is loaded from another company's servers.
- Corners are square (buttons, form fields). No boxes or cards around content, no coloured stripes down the side of a block, no hand-drawn underlines, no boxes around logos. Section labels and menu items are small spaced capitals.
- Colours: black background, white text, and the two brand colours from the logo, brass `#B8935A` and oxblood `#5A1619`. Brass marks actions, links, labels and the current page. Oxblood is too dark to read as type on black, so it is used only as a fill behind white type (hover states, text selection, the preview bar). Every grey is white at a lower opacity. Photos are shown in full colour. Firm logos on Placements are shown in white.
- Logo: the "horned bank" mark from the brand kit (a bank front with bull horns), with the name beside it in Cinzel on three lines. Source files: `src/components/Mark.astro`, `public/favicon.svg`, `scripts/brand/horned-bank-on-dark.svg`. Run `node scripts/make-assets.mjs` after changing them.
- Sections on a page stand well apart (48 to 88px); headings sit close to what they introduce. Text runs the full width of the page, from margin to margin (the page is at most 1200px wide); the four program blocks on Who We Are keep their own two-across grid. Do not add a disclaimer under the logo wall.

## Home (`/`)

The home page is a one-screen landing page. It has no site header and no site footer, and it is built to fit the window without scrolling.

- Title: `Michigan Banking Initiative | University of Michigan`
- Description: `Michigan Banking Initiative (MBI) is a student-run club at the Ross School of Business, University of Michigan. Members prepare for careers in banking and finance.`
- Photo: placeholder `presenting-hero.jpg` (`src/assets/placeholder/presenting-hero.jpg`), on the left on a wide screen. On a narrow screen it becomes a band across the top with the name on it. Alt text is the placeholder alt text under Global.
- H1: `Michigan Banking Initiative`, plain text (no underline or highlight), with the logo mark above it and, under the name, two short lines set in small, spaced capitals: `at the Ross School of Business` then `University of Michigan`. Keep both lines short: a longer line wraps and the page stops fitting one screen.
- Lead: `Welcome to MBI. Members prepare for careers in investment banking, private equity and asset management.`
- Buttons, only for visitors: `Apply` (→ /recruitment/) while applications are open or scheduled; `Contact us` (→ /contact/) when the contact form is switched on. `Contact us` is dark when it is the only button and outline when `Apply` is also shown. With neither, there is no button row at all.
- Tabs, always stacked in one column, in this order, each a row with an arrow: `Who We Are` · `Placements` · `Leadership` · `Recruitment` · `Member Sign-In` (last). They never sit side by side; in a short, wide window the rows and gaps tighten so all five still fit.
- No small print. The sentence that the club is an official student club of the Ross School of Business and that nothing on the site is investment advice was removed from every page in December 2026, with the sign-in link that followed it. The test suite keeps both out. (`llms.txt` still states that the club is an official Ross club.)
- No member counts, no members' school names (Ross is named once, in the line under the club name), no section blocks. Everything else lives on the section pages.

**The fit-on-one-screen rule.** The page must not scroll, up or sideways, at these window sizes (width x height). The test suite checks every one in a real browser, on the normal build and on a build with the contact form on:

2560x1440 · 1920x1080 · 1728x1117 · 1536x864 · 1440x900 · 1366x768 · 1366x650 · 1280x720 · 1280x600 · 1180x820 · 1024x768 · 1024x600 · 900x700 · 861x640 · 860x1000 · 820x1180 · 768x1024 · 430x746 · 414x720 · 412x780 · 393x660 · 390x664 · 375x667 · 360x640

At 320x568 and 844x390 the page may scroll, but nothing may be cut off and the Member sign-in link must be reachable. If you change the home page text or sizes, run `npm test`: it tells you which window size broke. The styles are the `.landing` block in `src/styles/global.css`. The list of sizes is `FIT_SIZES` in `scripts/test-site.mjs`.

## Who We Are (`/who-we-are/`)

Absorbs the old Program page.

- Title: `Who We Are | Michigan Banking Initiative`
- Description: `Michigan Banking Initiative (MBI) is a student-run club at the University of Michigan's Ross School of Business. What it does and how its Analyst Program works.`
- H1: `Who we are`
- Lead: `Michigan Banking Initiative (MBI) prepares University of Michigan students for careers in banking and finance. It was founded in 2019 and is run entirely by students.`
- H2 `What we do`: `MBI teaches the technical and professional skills that careers in banking and finance require. Members follow financial markets, hear from people who work in the industry and practise the material in projects. Prior finance experience is not required.`
- H2 `The program`, then four H3 blocks:
  - `Analyst Program`: `Analysts attend weekly education sessions. The curriculum covers accounting, valuation, financial modeling, transaction analysis, market analysis and recruiting preparation.`
  - `Desks and projects`: `Analysts work in desks, each focused on an area such as markets, industry coverage or transactions. Each desk completes projects during the semester and presents them to the club.`
  - `Speaker series`: `Professionals from investment banking, sales and trading, private equity and asset management speak at general meetings and take questions from members.`
  - `Professional development`: `Sessions cover finance recruiting: building a résumé, networking and interviewing.`
- The four blocks sit two across (one across on a phone). The wording follows the club's constitution. No photo.


## Placements (`/placements/`)

- Always in the nav and footer, always indexable and in the sitemap.
- Title: `Placements | Michigan Banking Initiative`
- Description: `Firms where alumni of Michigan Banking Initiative (MBI) have worked, in investment banking, private equity, asset management and consulting.`
- H1: `Placements`
- Intro line: `MBI alumni have gone on to work at these firms.`
- Logo wall: four groups, each with an H2 (a thin rule under it), in this order: `Investment banks` · `Private equity and credit` · `Asset management` · `Consulting`. Each firm is one logo in a column list (28 in all as of December 2026), shown in its own colours. Each group's logos sit together on one white panel, because most firm logos are black or navy and would vanish on the black page. The logo's alt text is the firm's name. No member names appear in the wall.
- **Where to edit the list:** `src/data/firms.ts` lists the groups, the firms and each firm's logo file. Logo files are in `public/firms/`; `public/firms/SOURCES.txt` records where each one came from. To add a firm, add its logo file, then add a line to `src/data/firms.ts`. A firm with no logo file is shown as its name in type. Add or remove a firm only on the board's say-so. The page reads each logo's size when the site is built.
- **Who is behind each firm:** every firm must be backed by at least one named person from MBI in the board's private placements record. That record names people, so it is kept outside this repo (the repo is public). The rule: the person works or worked at the firm full-time, found with medium confidence or better. Internships are recorded there but do not add a firm. Add the person to the record before adding the firm here.
- H2 `Offers by year` (only when members have reported offers that the board approved): H3 year headings, newest first. Each row, plain text: firm · group or team · `Internship` or `Full-time` · member name (only if that member consented to show it) · class year. Footnote: `Updated {Month YYYY}.` When there are no offers, this section is not on the page.
- H2 `Careers members prepare for`: one paragraph, no list, no `#careers` anchor: `Members recruit for investment banking, sales and trading, private equity and asset management. The Analyst Program covers the accounting, valuation and financial modeling that those interviews test.`

## Leadership (`/leadership/`)

- Title: `Leadership | Michigan Banking Initiative`
- Description: `The executive board of Michigan Banking Initiative (MBI) at the University of Michigan: the students who run the club, with their roles and class years.`
- H1: `Leadership`
- No lead sentence and no `Executive board` heading. Approved profiles that have a board title come first, one card per person, with the person's name as an H2 (so the headings run H1 then H2, with no skipped level). Cards: headshot, name, **the person's own board title**, class year, major, LinkedIn link. Every card carries its own title, so two co-presidents each show `Co-President`. **Do not replace the titles on the cards with a shared label above a group** (tried in November 2026; the club prefers a title on each card). People who share a title are kept next to each other, wherever each was placed in the order; the pair sits where its first holder sits. Titles that differ only in capitals or spacing count as the same. Then H2 `Members`: approved profiles without a title, only when there are any. Board titles and order are set by an administrator, never by the member. `llms.txt` lists the board one line per title (`- Title: Name, Name`).
- Empty state (no approved profiles): `Board profiles are being added. Members can sign in to add theirs.` + link `Member sign-in →`. While empty the page is `noindex` and out of the sitemap.

## Recruitment (`/recruitment/`)

- Title: `Recruitment | Michigan Banking Initiative`
- Description: `How to join Michigan Banking Initiative (MBI) at the University of Michigan. General membership is open. Analyst positions are by application.`
- H1: `Recruitment`
- Lead: `General membership is open. Analyst positions are by application.`
- Under the lead, when `selectivity` is set in `club.ts`: `In {term}, {applied} students applied and {admitted} were admitted.` (hidden otherwise)
- Status block, driven by `club.ts`. Applications are for analyst positions:
  - open: `Analyst applications are open until {closes}.` + button `Apply now` → application link
  - scheduled: `Analyst applications open {opens}.`
  - default (no cycle open or dated): no status sentence. **The page does not say `Applications are closed. Dates for the next cycle have not been announced.`** (removed in December 2026 at the club's request; the test suite keeps it off every page).
- In the status block, under the status sentence, when `interestForm.url` is set in `club.ts`: `For {term}, fill out the Interest Form.` The words `Interest Form` are the link (→ the Google Form). For example `For Winter 2027, fill out the Interest Form.` Hidden otherwise. With no status sentence and no form address, the whole status block is left out.
- H2 `Positions`, then two H3 blocks:
  - `General member` — `General membership is open. In future cycles, general members get priority over new applicants for analyst positions. Priority does not guarantee a position.`
  - `Analyst` — `Analyst positions are by application. The application has one interview round, and every applicant is interviewed. An interview does not guarantee a position.`
- H2 `Dues` (only when `dues` is set in `club.ts`): `{dues}.` For example `$25 per semester.`
- There is no questions list. The facts it held live in one place each (see Global).

## Contact (`/contact/`)

The Contact page exists only when the contact form is switched on. The site checks this each time it is built: it asks the database whether `supabase/03_contact.sql` has been run. Until then there is no Contact page, no link to it, and the home page shows `Member sign-in` as its second button (see Home).

- Title: `Contact | Michigan Banking Initiative`
- Description: `Contact Michigan Banking Initiative (MBI), the student banking and finance club at the University of Michigan's Ross School of Business.`
- H1: `Contact`
- Lead: `Send the MBI board a message.`
- Fields, in this order:
  - `Name` — required, up to 120 characters.
  - `Email` — required.
  - `Firm, school or organization` — optional, up to 160 characters.
  - `What is this about?` — required. Choices: `Recruiting or meeting members` · `Speaking at MBI` · `Joining MBI` · `Something else`. None is chosen to start with.
  - `Message` — required, 10 to 4,000 characters. Hint: `10 to 4,000 characters.`
  - A hidden field that people never see, labelled `Leave this field empty`. Robots fill it in; a message that fills it is thrown away silently.
- Button: `Send message`. Under it: `Your message goes to the MBI board.`
- While sending, the button reads `Sending…` and cannot be pressed again.
- On success the form is replaced by: `Your message has been sent to the MBI board.` and a link `Back to the home page`.
- Field messages: `Enter your name.` · `Enter a valid email address.` · `Choose what this is about.` · `Write at least 10 characters.` · `Keep the message to 4,000 characters or fewer.` · `Keep this to 160 characters or fewer.`
- Limits, answered by the database: `You have sent three messages today. Try again tomorrow.` (one sender, three a day) · `The form is busy. Try again in an hour.` (twenty an hour for everyone, or 500 unhandled messages waiting).
- Any other failure: `Your message was not sent. Check your connection and try again.` Whatever the person typed stays in the form.
- Without JavaScript: a notice says the form needs JavaScript to send.
- The board reads messages on the admin page, under `Messages` (see Members area). There is no email alert when a message arrives.

## Members area (not indexed: `noindex`)

- `/members` — H1 `Member sign-in` — no lead sentence under the heading — the sentence `Sign in with your University of Michigan Google account to create or update your profile.` appears once, in the sign-in panel — button `Sign in with Google` — note: `Use your @umich.edu Google account. New members can create a profile right away. The board approves every profile before it appears on the site.`
- States: not configured → `Member sign-in is not switched on yet.` · wrong domain → `Use your @umich.edu account.` · applicant (signed in, not on the roster yet) → the profile form with the line `Fill in your profile and submit it. The board reviews it before anything appears on the site.` There is no "not on the roster" state: anyone with an @umich.edu Google account can create a profile, and approval by the board makes them a member.
- `/members/profile` — H1 `Your profile` — fields: full name; class year; major; LinkedIn URL; headshot; short bio (max 400 characters); placements (firm, group or team, internship or full-time, year). Board title is shown read-only with the note `Set by the board.`
- Consent heading `Choose what appears on the public site` — checkboxes: `My name, class year and program` · `My headshot` · `My LinkedIn link` · `My placements` · `My name next to my placements`. Note: `Nothing appears publicly until the board approves your profile. You can unpublish or delete your profile at any time.`
- Buttons: `Save draft` · `Submit for approval` · `Delete my profile`. Status line: `Draft` / `Waiting for board approval` / `Published` / `Changes requested: {note}`.
- `/members/admin` — H1 `Board admin` — tabs: `Roster` (intro: `People on this list are confirmed members. Approving a profile adds its owner automatically.` Add/remove umich emails, paste a list), `Review` (each submitter's email, a `New` badge for people not yet on the roster, approve / request changes / `Delete` with the confirm `Delete this profile? This cannot be undone.` then `Profile deleted.`; below it a `Published` list with `Unpublish` and a required note), `Board titles` (every submitted or approved profile, name and email; assign title and display order), `Messages` (contact form messages, newest first; the tab shows how many are waiting, such as `Messages (2)`. Each card has the name, the email as a link, the organization, the topic, the date and time, the message with its line breaks, a `New` or `Handled` tag, `Mark handled` or `Reopen`, and `Delete` (asks first). `Delete all handled` removes every handled message. Empty: `No messages.` If the form is not installed: `The contact form is not switched on. Run supabase/03_contact.sql in Supabase, then republish the site.`), `Export` (CSV).

## Search and AI facts (not visible on the pages)

- Home page only: a `google-site-verification` tag in the `<head>` (value `googleSiteVerification` in `src/data/club.ts`). It proves ownership of the site to Google Search Console. Do not remove it.
- Home page only: a second `google-site-verification` tag (value `googleSiteVerificationOldAddress`) for the Search Console property of the old address, which forwards here. Keep it while that property is in use.
- Home page only: an `msvalidate.01` tag (value `bingSiteVerification`). It proves ownership of the site to Bing Webmaster Tools. Do not remove it.
- Site root: a text file named after the IndexNow key, holding the key (`public/119ce90d0edd0a8ef4d1ddba81a9fc4a.txt`). It lets `npm run indexnow` tell Bing and the other IndexNow search engines that pages changed. The key is not a secret.
- Every page: `og:locale` `en_US`; BreadcrumbList structured data on inner pages (no visible breadcrumbs).
- Home page Organization data: name; `alternateName` as a list (`MBI` and the two former names); description; founding date; address (Ann Arbor, MI, US, from `club.location`); `knowsAbout`; `contactPoint` with the Contact page address only when the contact form is on; `email` only when `contactEmail` is set.
- Leadership: Person data with an `image` when a headshot is published.
- `llms.txt`: states the rename year, and has a `Leadership` list (name, title) when board members are published.
- Sitemap: each entry has `lastmod`, the date of the newest git commit (left out when git is not available).
