import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const iconPath = path.join(rootDir, 'src/assets/media/betterme-icon.png');
const shotPath = path.join(rootDir, 'src/assets/media/02-resume-studio-dark-hd.png');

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

function buildSvg({ brand, subBrand, headline, line1, line2, chip1, chip2, pill }) {
  return `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#05070a"/>
      <stop offset="100%" stop-color="#0b111b"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.22" cy="0.22" r="0.55">
      <stop offset="0%" stop-color="#0f766e" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.80" cy="0.72" r="0.55">
      <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.16"/>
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
  <rect x="56" y="56" width="1088" height="518" rx="28" fill="#ffffff" fill-opacity="0.055" stroke="url(#glassEdge)" stroke-width="1.5"/>
  <text x="190" y="136" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="30" font-weight="700" fill="#f5f7fa">${brand}</text>
  <text x="190" y="168" font-family="ui-monospace, SF Mono, Menlo, monospace" font-size="16" font-weight="600" fill="#7dd3fc">${subBrand}</text>
  <text x="104" y="252" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="38" font-weight="700" fill="#ffffff">${headline}</text>
  <text x="104" y="308" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="22" font-weight="500" fill="#cbd5e1">${line1}</text>
  <text x="104" y="344" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="22" font-weight="500" fill="#cbd5e1">${line2}</text>
  <rect x="104" y="392" width="134" height="36" rx="18" fill="#5eead4" fill-opacity="0.14" stroke="#5eead4" stroke-opacity="0.4"/>
  <text x="171" y="416" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="15" font-weight="600" fill="#5eead4">${chip1}</text>
  <rect x="252" y="392" width="176" height="36" rx="18" fill="#7dd3fc" fill-opacity="0.14" stroke="#7dd3fc" stroke-opacity="0.4"/>
  <text x="340" y="416" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="15" font-weight="600" fill="#7dd3fc">${chip2}</text>
  <rect x="104" y="458" width="276" height="52" rx="26" fill="#ffffff" fill-opacity="0.94"/>
  <text x="242" y="491" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="18" font-weight="700" fill="#05070a">${pill}</text>
</svg>
`;
}

async function generateOg(fileName, spec) {
  const outPath = path.join(rootDir, 'public', fileName);
  await sharp(Buffer.from(buildSvg(spec)))
    .composite([
      { input: iconBuf, left: 104, top: 102 },
      { input: roundedShot, left: 590, top: 162 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(outPath);
  console.log(`Generated ${outPath}`);
}

await generateOg('og.png', {
  brand: 'BetterMe',
  subBrand: '本地优先 · 个人职业工作台',
  headline: 'AI 不编造你的经历',
  line1: '从简历到 Offer，一站搞定',
  line2: '所有数据只留在你的电脑',
  chip1: '完全免费',
  chip2: '100% 本地优先',
  pill: 'macOS · Windows · Linux',
});

await generateOg('og-en.png', {
  brand: 'BetterMe Career OS',
  subBrand: 'Local-First Desktop Career App',
  headline: 'Never invents your past',
  line1: 'Resume, 3D Job Map &amp; Mock Interviews',
  line2: 'Every byte stays on your computer.',
  chip1: 'Free Forever',
  chip2: '100% Local-First',
  pill: 'macOS · Windows · Linux',
});
