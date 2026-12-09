# Before launch

## Lines the board must confirm
Confirmed on 2026-11-30, the day the site was made findable in search. These sentences were drafted from the club's public description. To change one, edit it in the file shown. Facts that live in `src/data/club.ts` are changed there.

| # | Sentence | File |
|---|----------|------|
| 1 | Dues: "$25 per semester" (Recruitment page, llms.txt) | `src/data/club.ts` (`dues`) |
| 2 | "Members apply the material in team projects and present their work to the club." | `src/pages/who-we-are.astro` |
| 3 | "Sessions cover finance recruiting: building a résumé, networking and interviewing." | `src/pages/who-we-are.astro` |
| 4 | "Sustainable finance is now a line of business at banks, asset managers and funds. Members use RBI to prepare for roles in:" and the four roles listed under it | `src/pages/placements.astro` |
| 5 | Contact email for the VP of External (optional once the contact form is on) | `src/data/club.ts` (`contactEmail`) |

The Who We Are page description fits the 165-character limit the site tests enforce.

## Also do
- [ ] Contact email (optional): set `contactEmail` in `src/data/club.ts`. It goes into llms.txt and the facts search engines read; it is not printed on a page.
- [x] Firm list on the Placements page checked against named people (2026-12-03). Every firm in `src/data/firms.ts` is backed by someone from RBI in the board's private placements record, which stays outside this public repo. Firms with no one confirmed were taken off; their logo files stay in `public/firms/` in case they return.
- [ ] Run `supabase/03_contact.sql` to switch on the contact form (see step 3 in `docs/SETUP.md`). Until it is run, the site has no Contact page and the home page shows Member sign-in as its second button.
- [ ] Social links: fill `social` in `src/data/club.ts`. Empty ones are hidden.
- [ ] Selectivity line (optional): set `selectivity` in `src/data/club.ts` (term, applied, admitted) to show "In {term}, {applied} students applied and {admitted} were admitted." on the Recruitment and home pages. It stays hidden until all three are set.
- [ ] Application dates: set `application` in `src/data/club.ts` (state, opens, closes, applyUrl).
- [ ] Replace the placeholder home photo (see README). It is a stock photo of people who are not RBI members.
- [ ] Test Google sign-in with a real student account (see the warning at the top of `docs/SETUP.md`).
- [x] Make the site findable: done 2026-11-30. `searchVisible` is `true` in `src/data/club.ts`, so the public pages no longer ask search engines to stay away. Set it back to `false` to hide the site from search again.
