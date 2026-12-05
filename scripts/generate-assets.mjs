/**
 * Generates the static Open Graph image and app icons.
 * Run with: npm run assets
 *
 * The resume PDF is generated separately by scripts/generate-resume.py
 * (requires Python + reportlab) so it is never overwritten accidentally.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="purple" cx="18%" cy="18%" r="60%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".55"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="blue" cx="88%" cy="80%" r="65%">
      <stop offset="0%" stop-color="#737373" stop-opacity=".45"/>
      <stop offset="100%" stop-color="#737373" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="text" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e5e5e5"/>
      <stop offset="48%" stop-color="#a3a3a3"/>
      <stop offset="100%" stop-color="#e5e5e5"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#030303"/>
  <rect width="1200" height="630" fill="url(#purple)"/>
  <rect width="1200" height="630" fill="url(#blue)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1010" cy="108" r="210" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="1.5"/>
  <circle cx="1010" cy="108" r="150" fill="none" stroke="#737373" stroke-opacity=".2" stroke-width="1.5"/>
  <circle cx="1010" cy="108" r="90" fill="none" stroke="#a3a3a3" stroke-opacity=".25" stroke-width="1.5"/>
  <text x="80" y="212" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#a1a1aa" letter-spacing="6">HELLO! I'M</text>
  <text x="76" y="318" font-family="Segoe UI, Arial, sans-serif" font-size="86" font-weight="700" fill="url(#text)">Rudraa Khadela</text>
  <rect x="80" y="352" width="300" height="4" rx="2" fill="url(#text)"/>
  <text x="80" y="430" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#e4e4e7">ML • AI • Developer</text>
  <text x="80" y="478" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#a1a1aa">Building intelligent AI solutions with Python, PyTorch and modern AI tooling.</text>
  <g font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#e5e5e5">
    <rect x="80" y="512" width="184" height="46" rx="23" fill="#ffffff" fill-opacity=".14" stroke="#a3a3a3" stroke-opacity=".35"/>
    <text x="110" y="542">AI Enthusiast</text>
    <rect x="280" y="512" width="238" height="46" rx="23" fill="#737373" fill-opacity=".12" stroke="#e5e5e5" stroke-opacity=".3"/>
    <text x="310" y="542">ML Engineer</text>
    <rect x="534" y="512" width="240" height="46" rx="23" fill="#ffffff" fill-opacity=".12" stroke="#a3a3a3" stroke-opacity=".3"/>
    <text x="564" y="542">GenAI &amp; LLMs</text>
  </g>
  <text x="1120" y="592" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#71717a">rudraa.dev</text>
</svg>`;

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b0614"/>
      <stop offset="100%" stop-color="#030303"/>
    </linearGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#a3a3a3"/>
      <stop offset="100%" stop-color="#737373"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#bg)"/>
  <circle cx="140" cy="120" r="190" fill="#ffffff" opacity=".2"/>
  <circle cx="400" cy="420" r="190" fill="#737373" opacity=".16"/>
  <circle cx="256" cy="256" r="166" fill="none" stroke="url(#ring)" stroke-width="10" opacity=".85"/>
  <text x="256" y="300" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="150" font-weight="700" fill="#ffffff" letter-spacing="-6">RK</text>
</svg>`;

await mkdir(path.join(root, "public"), { recursive: true });
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(root, "public", "og.png"));
await sharp(Buffer.from(iconSvg)).resize(512, 512).png().toFile(path.join(root, "public", "icon.png"));
await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile(path.join(root, "public", "apple-icon.png"));
await sharp(Buffer.from(iconSvg)).resize(512, 512).png().toFile(path.join(root, "app", "icon.png"));
await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile(path.join(root, "app", "apple-icon.png"));

console.log("Generated OG image and app icons (public + app/).");
