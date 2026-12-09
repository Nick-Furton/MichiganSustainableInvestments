// Regenerates public/logo.png, public/apple-touch-icon.png and public/og.png. Run: node scripts/make-assets.mjs
// The icons come from public/favicon.svg (the horned-bank mark on black). The share image is the full logo
// for dark backgrounds (scripts/brand/horned-bank-on-dark.svg) centred on black, with a brass bar along the bottom.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
const svg = readFileSync('public/favicon.svg');
await sharp(svg, { density: 600 }).resize(512, 512).png().toFile('public/logo.png');
await sharp(svg, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
const lockup = readFileSync('scripts/brand/horned-bank-on-dark.svg', 'utf8').replace(/<svg[^>]*>/, '').replace('</svg>', '');
// The lockup is 1260 x 560. It is drawn 900 wide (400 tall), centred, a little above the middle.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#000000"/>
<svg x="150" y="105" width="900" height="400" viewBox="0 0 1260 560">${lockup}</svg>
<rect x="0" y="622" width="1200" height="8" fill="#b8935a"/>
</svg>`;
await sharp(Buffer.from(og), { density: 144 }).resize(1200, 630).png().toFile('public/og.png');
