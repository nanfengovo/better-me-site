import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const iconPath = path.join(rootDir, 'src/assets/media/betterme-icon.png');
const shotPath = path.join(rootDir, 'src/assets/media/01-resume-studio-light-hd.png');
const outPath = path.join(rootDir, 'public/og.png');

const svgOverlay = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eef2f8"/>
      <stop offset="100%" stop-color="#dfe9f6"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1364c8"/>
      <stop offset="100%" stop-color="#0b5cab"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="980" cy="120" r="240" fill="#0b5cab" opacity="0.08"/>
  <rect x="64" y="64" width="1072" height="502" rx="28" fill="#ffffff" stroke="#d5dfec" stroke-width="2"/>
  <text x="190" y="138" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="32" font-weight="700" fill="#0f172a">BetterMe</text>
  <text x="190" y="172" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="18" font-weight="600" fill="#0b5cab">Local-First Career OS</text>
  <text x="108" y="254" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="40" font-weight="700" fill="#0f172a">AI 不编造你的经历</text>
  <text x="108" y="310" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="24" font-weight="500" fill="#334155">从写简历、3D 找工作到模拟面试</text>
  <text x="108" y="346" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="24" font-weight="500" fill="#334155">一个桌面应用全搞定</text>
  <rect x="108" y="392" width="120" height="36" rx="18" fill="#e6f7f5" stroke="#0f766e" stroke-opacity="0.3"/>
  <text x="168" y="416" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="16" font-weight="600" fill="#0f766e">完全免费</text>
  <rect x="242" y="392" width="160" height="36" rx="18" fill="#e0eeff" stroke="#0b5cab" stroke-opacity="0.3"/>
  <text x="322" y="416" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="16" font-weight="600" fill="#0b5cab">100% 本地优先</text>
  <rect x="108" y="458" width="260" height="52" rx="26" fill="url(#accent)"/>
  <text x="238" y="491" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="20" font-weight="600" fill="#ffffff">macOS · Windows · Linux</text>
</svg>
`;

const iconBuf = await sharp(iconPath).resize(72, 72).png().toBuffer();
const shotBuf = await sharp(shotPath)
  .resize(520, 325, { fit: 'cover', position: 'top' })
  .png()
  .toBuffer();

// Round corners on shot
const shotMask = Buffer.from(
  `<svg width="520" height="325"><rect x="0" y="0" width="520" height="325" rx="16" ry="16" fill="#fff"/></svg>`
);
const roundedShot = await sharp(shotBuf)
  .composite([{ input: shotMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(svgOverlay))
  .composite([
    { input: iconBuf, left: 106, top: 106 },
    { input: roundedShot, left: 584, top: 162 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(outPath);

console.log(`Generated OG image at ${outPath}`);
