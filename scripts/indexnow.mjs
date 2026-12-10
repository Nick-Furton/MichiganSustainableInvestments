// Tells Bing and the other IndexNow search engines (Yandex, Seznam, Naver, Yep) that the site's public
// pages are new or changed, so they crawl them now instead of waiting to find them. Google does not
// take part in IndexNow; for Google use "Request indexing" in Search Console.
//
// Run it after a deploy that changed public pages:   npm run indexnow
//
// It reads the page list from the live sitemap, so it only ever sends pages that are really online.
// The key below is not a secret. IndexNow proves ownership by finding the same key in a text file at
// the site's root (public/<key>.txt). Keep the two in step.

const SITE = 'https://rossbankinginitiative.com';
const KEY = '119ce90d0edd0a8ef4d1ddba81a9fc4a';

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
};

const keyFile = (await get(`${SITE}/${KEY}.txt`)).trim();
if (keyFile !== KEY) throw new Error(`The key file at ${SITE}/${KEY}.txt does not hold the key. Deploy the site first.`);

const sitemaps = locs(await get(`${SITE}/sitemap-index.xml`));
const pages = (await Promise.all(sitemaps.map(async (s) => locs(await get(s))))).flat();
if (!pages.length) throw new Error('The sitemap lists no pages.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: pages }),
});

console.log(`Sent ${pages.length} pages to IndexNow:`);
for (const p of pages) console.log(`  ${p}`);
console.log(`IndexNow answered ${res.status} ${res.statusText}` + (res.status === 200 || res.status === 202 ? ' (accepted).' : '.'));
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text());
  process.exit(1);
}
