import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const mediaDir = path.join(rootDir, 'public/media');
const assetsDir = path.join(rootDir, 'src/assets/media');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'betterme-launch-'));

const W = 1280;
const H = 720;
const FPS = 30;
const WIN_W = 1000;
const WIN_H = 625;
const BAR_H = 28;
const WIN_X = Math.round((W - WIN_W) / 2); // 140
const WIN_Y = 34; // outer frame top; content starts at WIN_Y + BAR_H = 62

function runFfmpeg(args) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// 1. Build obsidian + dual ambient glow + subtle dot-grid background
async function buildStageBg(outPath) {
  const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="0.22" cy="0.24" r="0.58">
      <stop offset="0%" stop-color="#0f766e" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.80" cy="0.72" r="0.56">
      <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="0.9" fill="#ffffff" fill-opacity="0.09"/>
    </pattern>
    <radialGradient id="dotMaskGrad" cx="0.5" cy="0.5" r="0.55">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <mask id="dotMask"><rect width="${W}" height="${H}" fill="url(#dotMaskGrad)"/></mask>
  </defs>
  <rect width="${W}" height="${H}" fill="#05070a"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#dotMask)"/>
  <!-- Soft drop shadow behind macOS window -->
  <rect x="${WIN_X - 8}" y="${WIN_Y + 8}" width="${WIN_W + 16}" height="${WIN_H + BAR_H + 16}" rx="20" fill="#000000" fill-opacity="0.55"/>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(outPath);
}

// 2. Build frosted macOS window bezel + chapter pill overlay (transparent content hole)
async function buildFrameOverlay(outPath, { windowTitle, num, caption }) {
  const pillText = `${num} · ${caption}`;
  const pillW = Math.min(540, Math.max(290, pillText.length * 16 + 52));
  const pillX = WIN_X + 22;
  const pillY = WIN_Y + BAR_H + WIN_H - 54;

  const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#19212e" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#111722" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="pillRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.28"/>
    </linearGradient>
  </defs>
  <!-- Titlebar -->
  <path d="M ${WIN_X + 14} ${WIN_Y} H ${WIN_X + WIN_W - 14} Q ${WIN_X + WIN_W} ${WIN_Y} ${WIN_X + WIN_W} ${WIN_Y + 14} V ${WIN_Y + BAR_H} H ${WIN_X} V ${WIN_Y + 14} Q ${WIN_X} ${WIN_Y} ${WIN_X + 14} ${WIN_Y} Z" fill="url(#bar)"/>
  <line x1="${WIN_X}" y1="${WIN_Y + BAR_H}" x2="${WIN_X + WIN_W}" y2="${WIN_Y + BAR_H}" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>
  <circle cx="${WIN_X + 18}" cy="${WIN_Y + 14}" r="4.5" fill="#ff5f57"/>
  <circle cx="${WIN_X + 33}" cy="${WIN_Y + 14}" r="4.5" fill="#febc2e"/>
  <circle cx="${WIN_X + 48}" cy="${WIN_Y + 14}" r="4.5" fill="#28c840"/>
  <text x="${WIN_X + 68}" y="${WIN_Y + 18}" font-family="ui-monospace, SF Mono, Menlo, sans-serif" font-size="11.5" font-weight="500" fill="#a1a1a6">${escapeXml(windowTitle)}</text>
  <!-- Outer Specular Glass Border -->
  <rect x="${WIN_X + 0.75}" y="${WIN_Y + 0.75}" width="${WIN_W - 1.5}" height="${WIN_H + BAR_H - 1.5}" rx="14" fill="none" stroke="url(#rim)" stroke-width="1.5"/>
  <!-- Bottom-left Frosted Chapter Pill -->
  <rect x="${pillX}" y="${pillY}" width="${pillW}" height="38" rx="19" fill="#080c14" fill-opacity="0.82" stroke="url(#pillRim)" stroke-width="1.2"/>
  <circle cx="${pillX + 18}" cy="${pillY + 19}" r="4" fill="#5eead4"/>
  <text x="${pillX + 32}" y="${pillY + 24}" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="15" font-weight="600" fill="#f5f7fa">${escapeXml(pillText)}</text>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(outPath);
}

// 3. Build intro / outro full-frame kinetic slate PNG
async function buildSlatePng(outPath, { badge, line1, line2, sub, footer }) {
  const iconBuf = await sharp(path.join(assetsDir, 'betterme-icon.png')).resize(84, 84).png().toBuffer();
  const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="sg1" cx="0.30" cy="0.25" r="0.60">
      <stop offset="0%" stop-color="#0f766e" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sg2" cx="0.74" cy="0.72" r="0.58">
      <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="sdots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="0.9" fill="#ffffff" fill-opacity="0.09"/>
    </pattern>
    <radialGradient id="smask" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <mask id="sm"><rect width="${W}" height="${H}" fill="url(#smask)"/></mask>
    <linearGradient id="t2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#7dd3fc"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#05070a"/>
  <rect width="${W}" height="${H}" fill="url(#sg1)"/>
  <rect width="${W}" height="${H}" fill="url(#sg2)"/>
  <rect width="${W}" height="${H}" fill="url(#sdots)" mask="url(#sm)"/>
  <rect x="${W / 2 - 140}" y="226" width="280" height="32" rx="16" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.18"/>
  <circle cx="${W / 2 - 118}" cy="242" r="3.5" fill="#7dd3fc"/>
  <text x="${W / 2 + 8}" y="247" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="13.5" font-weight="600" fill="#7dd3fc">${escapeXml(badge)}</text>
  <text x="${W / 2}" y="344" text-anchor="middle" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="62" font-weight="700" fill="#f5f7fa">${escapeXml(line1)}</text>
  <text x="${W / 2}" y="424" text-anchor="middle" font-family="-apple-system, PingFang SC, Microsoft YaHei, sans-serif" font-size="56" font-weight="700" fill="url(#t2)">${escapeXml(line2)}</text>
  <text x="${W / 2}" y="492" text-anchor="middle" font-family="-apple-system, PingFang SC, sans-serif" font-size="22" font-weight="500" fill="#a1a1a6">${escapeXml(sub)}</text>
  <text x="${W / 2}" y="588" text-anchor="middle" font-family="ui-monospace, SF Mono, Menlo, sans-serif" font-size="15" font-weight="600" fill="#86868b">${escapeXml(footer)}</text>
</svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: iconBuf, left: Math.round(W / 2 - 42), top: 112 }])
    .png()
    .toFile(outPath);
}

// 4. Render a static PNG slate as a subtle zoom-in 30fps MP4 segment
function renderSlateClip(pngPath, durationSec, outMp4) {
  const frames = Math.round(durationSec * FPS);
  runFfmpeg([
    '-loop', '1',
    '-i', pngPath,
    '-t', String(durationSec),
    '-vf', `scale=1408:792,zoompan=z='min(1.045,1+0.00045*on)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=${W}x${H}:fps=${FPS},format=yuv420p`,
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-r', String(FPS),
    outMp4,
  ]);
}

// 5. Render a recorded UI MP4 inside obsidian stage + frosted macOS window bezel
async function renderUiClip({ inputMp4, durationSec, windowTitle, num, caption, outMp4 }) {
  const overlayPng = path.join(tmpDir, `ov-${num}.png`);
  await buildFrameOverlay(overlayPng, { windowTitle, num, caption });
  const stageBg = path.join(tmpDir, 'stage-bg.png');
  const contentY = WIN_Y + BAR_H;

  // Gentle linear scale-up over clip duration via smooth eval-crop? Keep razor-sharp exact 1000x625 Lanczos scaling at 30fps!
  runFfmpeg([
    '-loop', '1', '-t', String(durationSec), '-i', stageBg,
    '-stream_loop', '-1', '-t', String(durationSec), '-i', inputMp4,
    '-loop', '1', '-t', String(durationSec), '-i', overlayPng,
    '-filter_complex',
    `[1:v]fps=${FPS},scale=${WIN_W}:${WIN_H}:flags=lanczos,setsar=1[ui];` +
    `[0:v][ui]overlay=${WIN_X}:${contentY}:shortest=1[base];` +
    `[base][2:v]overlay=0:0:shortest=1,format=yuv420p[out]`,
    '-map', '[out]',
    '-t', String(durationSec),
    '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-r', String(FPS),
    outMp4,
  ]);
}

// 6. Render Scene 2: razor-sharp ATS Visual <-> ATS Parser animated curtain wipe
async function renderAtsWipeClip({ durationSec, outMp4 }) {
  const overlayPng = path.join(tmpDir, 'ov-02.png');
  await buildFrameOverlay(overlayPng, {
    windowTitle: 'BetterMe · 视觉排版 ↔ ATS 解析透视',
    num: '02',
    caption: '119 套版式 · 视觉与 ATS 实时对照',
  });
  const stageBg = path.join(tmpDir, 'stage-bg.png');
  const visualFit = path.join(tmpDir, 'ats-visual-fit.png');
  const parserFit = path.join(tmpDir, 'ats-parser-fit.png');

  for (const [src, dst] of [
    [path.join(assetsDir, 'ats-visual.png'), visualFit],
    [path.join(assetsDir, 'ats-parser.png'), parserFit],
  ]) {
    await sharp(src)
      .resize(WIN_W, WIN_H, { fit: 'contain', background: { r: 11, g: 15, b: 21, alpha: 1 } })
      .png()
      .toFile(dst);
  }

  const contentY = WIN_Y + BAR_H;
  // Smooth sine wipe expression: split X inside 0..WIN_W sweeps from 500 -> 820 -> 180 -> 500
  const splitExpr = `500+320*sin(2*PI*t/${durationSec.toFixed(2)})`;

  runFfmpeg([
    '-loop', '1', '-t', String(durationSec), '-i', stageBg,
    '-loop', '1', '-t', String(durationSec), '-i', parserFit,
    '-loop', '1', '-t', String(durationSec), '-i', visualFit,
    '-loop', '1', '-t', String(durationSec), '-i', overlayPng,
    '-f', 'lavfi', '-t', String(durationSec), '-i', `color=c=black:s=${WIN_W}x${WIN_H}:r=${FPS}`,
    '-f', 'lavfi', '-t', String(durationSec), '-i', `color=c=white:s=${WIN_W}x${WIN_H}:r=${FPS}`,
    '-f', 'lavfi', '-t', String(durationSec), '-i', `color=c=#7dd3fc:s=3x${WIN_H}:r=${FPS}`,
    '-filter_complex',
    `[4:v][5:v]overlay=x='-(${WIN_W}-(${splitExpr}))':y=0:shortest=1,format=gray[mask];` +
    `[2:v]fps=${FPS},format=rgba[vis];` +
    `[vis][mask]alphamerge[visMasked];` +
    `[1:v]fps=${FPS},format=rgba[par];` +
    `[par][visMasked]overlay=0:0:shortest=1[split];` +
    `[split][6:v]overlay=x='${splitExpr}-1':y=0:shortest=1[wiped];` +
    `[0:v][wiped]overlay=${WIN_X}:${contentY}:shortest=1[base];` +
    `[base][3:v]overlay=0:0:shortest=1,format=yuv420p[out]`,
    '-map', '[out]',
    '-t', String(durationSec),
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-r', String(FPS),
    outMp4,
  ]);
}

async function main() {
  try {
    const stageBg = path.join(tmpDir, 'stage-bg.png');
    await buildStageBg(stageBg);

    const introPng = path.join(tmpDir, 'intro.png');
    await buildSlatePng(introPng, {
      badge: 'BetterMe · 个人职业工作台',
      line1: 'AI 不编造你的经历',
      line2: '从简历到 Offer，一站搞定',
      sub: '45 秒看懂：事实库 · 119 套版式 · 3D 地图 · 模拟面试',
      footer: '完全免费  ·  100% 本地优先  ·  macOS / Windows / Linux',
    });

    const outroPng = path.join(tmpDir, 'outro.png');
    await buildSlatePng(outroPng, {
      badge: '所有数据，只留在你的电脑',
      line1: '把求职工作台',
      line2: '装回你自己的电脑',
      sub: '完全免费 · 自带模型或断网离线 · 随时完整导出',
      footer: 'BetterMe  ·  BetterMe Career OS',
    });

    const clips = [
      { file: path.join(tmpDir, '00-intro.mp4'), dur: 3.2, trans: 'fade' },
      { file: path.join(tmpDir, '01-inventory.mp4'), dur: 6.8, trans: 'smoothleft' },
      { file: path.join(tmpDir, '02-ats.mp4'), dur: 6.6, trans: 'dissolve' },
      { file: path.join(tmpDir, '03-atlas.mp4'), dur: 7.4, trans: 'smoothleft' },
      { file: path.join(tmpDir, '04-interview.mp4'), dur: 6.8, trans: 'dissolve' },
      { file: path.join(tmpDir, '05-desktop.mp4'), dur: 6.8, trans: 'fade' },
      { file: path.join(tmpDir, '06-outro.mp4'), dur: 3.8, trans: null },
    ];

    console.log('Rendering intro & outro slates...');
    renderSlateClip(introPng, clips[0].dur, clips[0].file);
    renderSlateClip(outroPng, clips[6].dur, clips[6].file);

    console.log('Rendering UI chapters...');
    await renderUiClip({
      inputMp4: path.join(mediaDir, 'inventory-factbase.mp4'),
      durationSec: clips[1].dur,
      windowTitle: 'BetterMe · 履历盘点与个人经历库',
      num: '01',
      caption: '先理清真实经历 · 绝不胡编数字',
      outMp4: clips[1].file,
    });

    await renderAtsWipeClip({
      durationSec: clips[2].dur,
      outMp4: clips[2].file,
    });

    await renderUiClip({
      inputMp4: path.join(mediaDir, 'atlas-commute-isochrone.mp4'),
      durationSec: clips[3].dur,
      windowTitle: 'BetterMe · 3D 岗位地图与通勤等时圈',
      num: '03',
      caption: '3D 地图算清通勤、房租与真实时薪',
      outMp4: clips[3].file,
    });

    await renderUiClip({
      inputMp4: path.join(mediaDir, 'mock-interview.mp4'),
      durationSec: clips[4].dur,
      windowTitle: 'BetterMe · 真实简历中英文模拟面试',
      num: '04',
      caption: '用自己的真实简历做逐字诊断演练',
      outMp4: clips[4].file,
    });

    await renderUiClip({
      inputMp4: path.join(mediaDir, 'desktop-shell.mp4'),
      durationSec: clips[5].dur,
      windowTitle: 'BetterMe · Sequoia 原生桌面与命令面板',
      num: '05',
      caption: '原生桌面质感 · 全键盘秒开响应',
      outMp4: clips[5].file,
    });

    // Stitch all 7 clips with 0.45s xfade transitions
    console.log('Stitching launch video with xfade transitions...');
    const fadeDur = 0.45;
    const inputArgs = clips.flatMap((c) => ['-i', c.file]);
    const filterParts = [];
    let prevLabel = '[0:v]';
    let offset = 0;

    for (let i = 0; i < clips.length - 1; i++) {
      offset += clips[i].dur - fadeDur;
      const nextLabel = i === clips.length - 2 ? '[vout]' : `[v${i + 1}]`;
      filterParts.push(
        `${prevLabel}[${i + 1}:v]xfade=transition=${clips[i].trans}:duration=${fadeDur}:offset=${offset.toFixed(2)}${nextLabel}`
      );
      prevLabel = nextLabel;
    }

    const outMp4 = path.join(mediaDir, 'launch-demo.mp4');
    const outWebm = path.join(mediaDir, 'launch-demo.webm');
    const outPoster = path.join(mediaDir, 'launch-demo-poster.jpg');

    runFfmpeg([
      ...inputArgs,
      '-filter_complex', filterParts.join(';'),
      '-map', '[vout]',
      '-an',
      '-c:v', 'libx264',
      '-crf', '23',
      '-preset', 'medium',
      '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart',
      outMp4,
    ]);

    console.log('Encoding VP9 WebM version...');
    runFfmpeg([
      '-i', outMp4,
      '-an',
      '-c:v', 'libvpx-vp9',
      '-crf', '33',
      '-b:v', '0',
      '-row-mt', '1',
      '-deadline', 'good',
      '-cpu-used', '2',
      outWebm,
    ]);

    // Save high-craft poster image (from intro slate with clean play hint)
    await sharp(introPng).jpeg({ quality: 88, mozjpeg: true }).toFile(outPoster);

    const mp4Stat = fs.statSync(outMp4);
    const webmStat = fs.statSync(outWebm);
    const posterStat = fs.statSync(outPoster);
    console.log(
      `Done! launch-demo.mp4=${(mp4Stat.size / 1024 / 1024).toFixed(2)}MB, ` +
      `launch-demo.webm=${(webmStat.size / 1024 / 1024).toFixed(2)}MB, ` +
      `poster=${(posterStat.size / 1024).toFixed(1)}KB`
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
