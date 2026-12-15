// The single source of club facts. Every page reads from this file.
// An empty value ('' or an empty list) hides the related piece of the page instead of printing a blank.

export type ApplicationState = 'unannounced' | 'scheduled' | 'open';

export const club = {
  // SEARCH SWITCH. true = search engines may list the site (switched on 2026-11-30, once the wording was
  // confirmed). false = every page asks search engines not to list the site (the soft-launch state).
  // The members area is hidden from search either way.
  searchVisible: true,
  // Google Search Console ownership tag (the "content" value of the meta tag Google hands out). It is
  // printed in the home page's <head>. Keep it: removing it un-verifies the site in Search Console.
  // This value belongs to the property https://rossbankinginitiative.com/ (added 2026-12-09).
  // Empty leaves the tag out.
  googleSiteVerification: 'zkMX8aFmCq5H2BWDqHZIu4znRY_Kd8Q8U57yZd8irDs',
  // Ownership tag of the Search Console property for the old address (https://michigansustainableinvestments.com/).
  // That address forwards here, so Google reads its tag from this home page. Keep it while the old property is
  // in use: Search Console's "Change of address" needs both properties verified. Empty leaves the tag out.
  googleSiteVerificationOldAddress: 'cKAKazvFgFBnHhqwWzVIpT7Jps6wVIvJEFaE3PDAk44',
  // Bing Webmaster Tools ownership tag (the "content" value of the msvalidate.01 meta tag Bing hands out),
  // printed in the home page's <head>. Keep it: Bing checks it again from time to time. Empty leaves it out.
  bingSiteVerification: 'A7F61484745BE0FDFB0A17DF609932B4',
  // Full club name, as written in titles and the footer.
  name: 'Michigan Banking Initiative',
  // Short form. Used only after the full name has appeared on a page.
  shortName: 'MBI',
  // One-line description shown in the footer-style summaries and llms.txt.
  descriptor: 'A student club at the Ross School of Business that prepares University of Michigan students for careers in banking and finance.',
  // The university's name. The club is an official student club of the Ross School of Business. The site uses no University logo.
  university: 'University of Michigan',
  // Where the club is. Not shown on the pages; it goes into the machine-readable facts that search engines read.
  location: { city: 'Ann Arbor', region: 'MI', country: 'US' },
  // Year the club was founded.
  founded: 2019,
  // Name the club was founded under (used in the footer and the facts file).
  formerName: 'Michigan Impact Investing Symposium',
  // The name it carried next, and the year it took that name.
  previousName: 'Michigan Sustainable Investments',
  previousRenamedYear: 2024,
  // Year the club took its current name.
  renamedYear: 2026,
  // TEMPORARY NOTE ABOUT AN OLDER NAME. For a few days in December 2026 the club went by "Ross Banking
  // Initiative (RBI)", and some résumés and messages carry that name. Until the end date below:
  //   - the footer line on every inner page ends with one more sentence, "Briefly known as ... in {when}.",
  //   - a page at /{path} says that it is the same club (it is in the sitemap and llms.txt, not in the menu),
  //   - the facts that search engines and AI assistants read on the home page list it as another name.
  // until: the LAST day all of that shows (YYYY-MM-DD, Ann Arbor time). The board asked for it to come down in
  // late January 2027. The site rebuilds itself every 6 hours, so the first rebuild after that day removes all
  // three with nobody touching anything. Setting name to '' removes them at once.
  briefName: { name: 'Ross Banking Initiative', shortName: 'RBI', when: 'December 2026', path: 'ross-banking-initiative/', until: '2027-01-31' },
  // Dues, written as it should read on the page. Empty hides the dues row and the dues question.
  dues: '$25 per semester',
  // Public contact address of the VP of External. Empty hides it.
  contactEmail: '',
  // Social links. Each one appears in the footer only when it has a value (use the full https:// address).
  social: { linkedin: '', instagram: '', x: '' },
  // How selective the last application round was. Fill in ALL THREE to show the sentence
  // "In {term}, {applied} students applied and {admitted} were admitted." on the Join page and the home page.
  // Leave term empty (or either number 0) to show nothing. Example term: 'Fall 2026'.
  selectivity: { term: '', applied: 0, admitted: 0 },
  // Application cycle for analyst positions (general membership is open). state: 'unannounced' | 'scheduled' | 'open'.
  // opens / closes: dates written YYYY-MM-DD. applyUrl: the application form address (needed for the Apply now button).
  application: {
    state: 'unannounced' as ApplicationState,
    opens: '',
    closes: '',
    applyUrl: '',
  },
  // Interest form for a coming term. With a url set, the Recruitment page's status box adds the sentence
  // "For {term}, fill out the Interest Form." with the words "Interest Form" linked to url.
  // Empty url hides the sentence. Empty term drops the "For {term}," part.
  interestForm: {
    term: 'Winter 2027',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSek6ferUMpKD6CxnshIPgUfwVBHhd63cR8BsiRAo0vTflMSxw/viewform',
  },
};

// Today's date in Ann Arbor as YYYY-MM-DD, read when the site is built. Tests set SITE_TODAY to try other days.
export const today = () => process.env.SITE_TODAY || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Detroit' });

// The briefly used name while it should still show, or null once its name is empty or its last day has passed.
export function activeBriefName() {
  const b = club.briefName;
  return b.name && (!b.until || today() <= b.until) ? b : null;
}

// The name-history line at the foot of every inner page. The last sentence is there only while activeBriefName() is set.
export function historyLine() {
  const b = activeBriefName();
  return `Founded in ${club.founded} as the ${club.formerName}. Renamed ${club.previousName} in ${club.previousRenamedYear} and ${club.name} in ${club.renamedYear}.`
    + (b ? ` Briefly known as ${b.name} (${b.shortName}) in ${b.when}.` : '');
}

// Apply is offered only while a cycle is open or has dates. Otherwise the button would lead nowhere.
export const applyOffered = () => club.application.state === 'open' || club.application.state === 'scheduled';

// The selectivity sentence, or '' while any of the three values is missing.
export function selectivitySentence() {
  const { term, applied, admitted } = club.selectivity;
  if (!term || !(applied > 0) || !(admitted > 0)) return '';
  return `In ${term}, ${applied} students applied and ${admitted} were admitted.`;
}

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
// 5 -> "five"; larger numbers stay as digits.
export const numberWord = (n: number) => (n >= 0 && n <= 10 ? WORDS[n] : String(n));
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// ['a','b','c'] -> "a, b and c"
export function listAnd(items: string[]) {
  if (items.length <= 1) return items.join('');
  return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
}
// "2026-03-03" -> "March 3, 2026". Returns '' for an empty or invalid date.
export function formatDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return '';
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (isNaN(+d)) return '';
  return d.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
}
