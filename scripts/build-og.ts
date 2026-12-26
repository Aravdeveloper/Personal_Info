// Renders public/og.png, the 1200x630 image shown when the site is shared.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { profile } from "../content/profile.ts";

const pub = join(import.meta.dirname, "..", "public");
const portrait = await sharp(readFileSync(join(pub, "portrait.webp"))).resize(360, 360)
  .composite([{ input: Buffer.from('<svg width="360" height="360"><rect width="360" height="360" rx="90"/></svg>'), blend: "dest-in" }]).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Segoe UI, Helvetica, Arial, sans-serif">
<defs><radialGradient id="a" cx=".85" cy=".1" r=".8"><stop stop-color="#ffd9c9"/><stop offset="1" stop-color="#eceffF"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="url(#a)"/>
<text x="80" y="265" font-size="76" font-weight="700" fill="#17163a">${profile.shortName}</text>
<text x="80" y="335" font-size="42" font-weight="600" fill="#5b35d5">${profile.title}</text>
<text x="80" y="400" font-size="32" fill="#55587a">${profile.focus.join(", ")}</text></svg>`;
await sharp(Buffer.from(svg)).composite([{ input: portrait, left: 780, top: 135 }]).png().toFile(join(pub, "og.png"));
