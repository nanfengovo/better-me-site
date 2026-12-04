import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const iconPath = path.join(rootDir, 'src/assets/media/betterme-icon.png');
const shotPath = path.join(rootDir, 'src/assets/media/02-resume-studio-dark-hd.png');
const outPath = path.join(rootDir, 'public/og.png');

const svgOverlay = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#05070a"/>
      <stop offset="100%" stop-color="#0b111b"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.25" cy="0.2" r="0.55">
      <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.82" cy="0.78" r="0.55">
      <stop offset="0%" stop-color="#1864d9" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="glassEdge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.2"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>
  <rect x="64" y="64" width="1072" height="502" rx="28" fill="#ffffff" fill-opacity="0.06" stroke="url(#glassEdge)" stroke-width="1.5"/>
  <text x="190" y="138" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="32" font-weight="700" fill="#f5f7fa">BetterMe</text>
  <text x="190" y="172" font-family="ui-monospace, SF Mono, Menlo, monospace" font-size="17" font-weight="600" fill="#7dd3fc">Local-First Career OS</text>
  <text x="108" y="254" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="40" font-weight="700" fill="#ffffff">AI 不编造你的经历</text>
  <text x="108" y="310" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="23" font-weight="500" fill="#cbd5e1">从写简历、3D 找工作到模拟面试</text>
  <text x="108" y="346" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="23" font-weight="500" fill="#cbd5e1">一个桌面应用全搞定</text>
  <rect x="108" y="392" width="120" height="36" rx="18" fill="#5eead4" fill-opacity="0.14" stroke="#5eead4" stroke-opacity="0.4"/>
  <text x="168" y="416" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="16" font-weight="600" fill="#5eead4">完全免费</text>
  <rect x="242" y="392" width="160" height="36" rx="18" fill="#7dd3fc" fill-opacity="0.14" stroke="#7dd3fc" stroke-opacity="0.4"/>
  <text x="322" y="416" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="16" font-weight="600" fill="#7dd3fc">100% 本地优先</text>
  <rect x="108" y="458" width="268" height="52" rx="26" fill="#ffffff" fill-opacity="0.94"/>
  <text x="242" y="491" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="19" font-weight="700" fill="#05070a">macOS · Windows · Linux</text>
</svg>
`;

const iconBuf = await sharp(iconPath).resize(72, 72).png().toBuffer();
const shotBuf = await sharp(shotPath)
  .resize(520, 325, { fit: 'cover', position: 'top' })
  .png()
  .toBuffer();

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

console.log(`Generated dark obsidian OG image at ${outPath}`);
