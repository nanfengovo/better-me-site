export type CardTier = 'obsidian' | 'ivory';

export interface PbrCardController {
  setTier: (tier: CardTier, flip?: boolean) => void;
  setScrollState: (progress: number) => void;
  setPointer: (nx: number, ny: number) => void;
  destroy: () => void;
}

const VERT_SRC = `#version 300 es
precision highp float;

in vec3 aPos;
in vec3 aNorm;
in vec2 aUv;
in float aEdge; // 0 = front, 1 = edge/bevel, 2 = back

uniform mat4 uModel;
uniform mat4 uViewProj;
uniform mat3 uNormMat;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out float vEdge;

void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(uNormMat * aNorm);
  vUv = aUv;
  vEdge = aEdge;
  gl_Position = uViewProj * wp;
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in float vEdge;

uniform sampler2D uFrontTex;
uniform sampler2D uBackTex;
uniform sampler2D uBumpTex;
uniform float uTime;
uniform float uIvory; // 0 = obsidian, 1 = satin ivory
uniform vec2 uPointer;
uniform vec3 uCamPos;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Analytical caustic + studio HDR environment reflection
vec3 sampleStudioEnv(vec3 R, float t, float ivory) {
  float y = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 darkGrad = mix(vec3(0.03, 0.06, 0.14), vec3(0.16, 0.28, 0.48), pow(y, 1.25));
  vec3 warmGrad = mix(vec3(0.28, 0.24, 0.20), vec3(0.98, 0.94, 0.87), pow(y, 0.9));
  vec3 base = mix(darkGrad, warmGrad, ivory);

  // Soft overhead studio strip reflection
  float strip1 = exp(-pow((R.x * 0.85 + R.y * 0.65 - 0.35 + uPointer.x * 0.22) * 3.8, 2.0));
  float strip2 = exp(-pow((R.x * 0.65 - R.y * 0.85 + 0.42 - uPointer.y * 0.18) * 5.2, 2.0));
  vec3 stripCol = mix(vec3(0.76, 0.89, 1.0), vec3(1.0, 0.96, 0.88), ivory);

  // Organic underwater caustic shimmer ribbons
  vec2 cUv = R.xy * 3.2 + vec2(t * 0.14, -t * 0.11);
  float w1 = sin(cUv.x * 2.4 + sin(cUv.y * 2.1 + t * 0.45));
  float w2 = cos(cUv.y * 2.7 - cos(cUv.x * 1.9 - t * 0.38));
  float caustic = pow(max(0.0, 1.0 - abs(w1 + w2) * 0.52), 4.0);
  vec3 causticCol = mix(vec3(0.45, 0.72, 1.0), vec3(1.0, 0.89, 0.72), ivory);

  return base + stripCol * (strip1 * 0.92 + strip2 * 0.42) + causticCol * caustic * 0.34;
}

void main() {
  bool isBack = vEdge > 1.5;
  bool isBevel = vEdge > 0.5 && vEdge < 1.5;

  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);

  // Base albedo & micro-bump relief
  vec3 albedo;
  float metalness;
  float roughness;

  if (isBevel) {
    // Precision CNC-chamfered metallic rim catching bright specular glints
    albedo = mix(vec3(0.42, 0.50, 0.64), vec3(0.86, 0.82, 0.76), uIvory);
    metalness = 0.94;
    roughness = 0.15;
  } else {
    vec2 sampleUv = isBack ? vec2(1.0 - vUv.x, vUv.y) : vUv;
    vec4 tex = isBack ? texture(uBackTex, sampleUv) : texture(uFrontTex, sampleUv);
    albedo = tex.rgb;

    // Sample embossed/debossed relief + 45-deg fine brushed grain from bump texture
    vec2 eps = vec2(1.0 / 512.0, 1.0 / 322.0);
    float hC = texture(uBumpTex, sampleUv).r;
    float hX = texture(uBumpTex, sampleUv + vec2(eps.x, 0.0)).r;
    float hY = texture(uBumpTex, sampleUv + vec2(0.0, eps.y)).r;

    // Fine diagonal 45-degree brushed aluminum micro-grooves
    float diag = (sampleUv.x * 1.586 + sampleUv.y) * 260.0;
    float brush = sin(diag + hash21(floor(sampleUv * vec2(320.0, 200.0))) * 2.2) * 0.008;

    vec3 dPdx = dFdx(vWorldPos);
    vec3 dPdy = dFdy(vWorldPos);
    vec2 dUdx = dFdx(vUv);
    vec2 dUdy = dFdy(vUv);
    vec3 T = normalize(dPdx * dUdy.y - dPdy * dUdx.y + vec3(1e-5, 0.0, 0.0));
    vec3 B = normalize(cross(N, T));

    float bumpStrength = isBack ? 0.45 : 1.05;
    N = normalize(N + T * ((hC - hX) * bumpStrength + brush) + B * ((hC - hY) * bumpStrength + brush));

    // Detect gold EMV chip region for warm high-metal specular
    float isChip = step(0.11, sampleUv.x) * step(sampleUv.x, 0.255) * step(0.38, sampleUv.y) * step(sampleUv.y, 0.60) * (1.0 - step(1.5, vEdge));
    metalness = mix(mix(0.78, 0.56, uIvory), 0.95, isChip);
    roughness = mix(mix(0.28, 0.34, uIvory), 0.18, isChip);
    // Slightly smoother engraved metal marks
    roughness = clamp(roughness - abs(hC - 0.5) * 0.14, 0.12, 0.52);
  }

  // Primary key light (top-left diagonal volumetric sun/moon source + pointer drift)
  vec3 L1 = normalize(vec3(-1.35 + uPointer.x * 0.9, 1.45 - uPointer.y * 0.65, 2.15));
  vec3 L2 = normalize(vec3(1.65 - uPointer.x * 0.45, -0.75, 1.4));
  vec3 L1Col = mix(vec3(0.84, 0.93, 1.0), vec3(1.0, 0.95, 0.86), uIvory) * 1.42;
  vec3 L2Col = mix(vec3(0.32, 0.48, 0.74), vec3(0.84, 0.74, 0.62), uIvory) * 0.65;

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float NdotL1 = max(dot(N, L1), 0.0);
  float NdotL2 = max(dot(N, L2), 0.0);
  float NdotV = max(dot(N, V), 0.001);

  // 45-degree anisotropic brushed specular lobe
  vec3 up = abs(N.z) < 0.99 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  vec3 T0 = normalize(cross(up, N));
  vec3 B0 = cross(N, T0);
  vec3 T45 = normalize(T0 * 0.7071 + B0 * 0.7071);
  vec3 B45 = normalize(-T0 * 0.7071 + B0 * 0.7071);

  float ax = roughness * 0.46;
  float ay = roughness * 1.65;
  float hT = dot(H1, T45);
  float hB = dot(H1, B45);
  float hN = max(dot(N, H1), 0.001);
  float anisoDenom = (hT * hT) / (ax * ax) + (hB * hB) / (ay * ay) + hN * hN;
  float spec1 = 0.34 / (max(anisoDenom * anisoDenom, 0.008));

  float spec2 = pow(max(dot(N, H2), 0.0), mix(26.0, 48.0, 1.0 - roughness)) * 0.45;

  // Schlick Fresnel
  vec3 F0 = mix(vec3(0.045), albedo, metalness);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - NdotV, 5.0);

  // Environment reflection + subtle diffuse ambient
  vec3 R = reflect(-V, N);
  vec3 envSpec = sampleStudioEnv(R, uTime, uIvory);
  vec3 envDiff = mix(vec3(0.11, 0.15, 0.24), vec3(0.56, 0.53, 0.49), uIvory);

  vec3 diffuse = albedo * (1.0 - metalness * 0.72) * (envDiff + L1Col * NdotL1 * 0.62 + L2Col * NdotL2 * 0.38);
  vec3 specular = F * (envSpec * mix(0.88, 0.62, uIvory) + L1Col * spec1 * NdotL1 + L2Col * spec2 * NdotL2);

  // Moving diagonal volumetric glare sweep across surface
  float sheenBand = exp(-pow(((vUv.x - vUv.y * 0.72) - (0.12 + uPointer.x * 0.42 + sin(uTime * 0.55) * 0.14)) * 5.2, 2.0));
  vec3 sheenCol = mix(vec3(0.68, 0.86, 1.0), vec3(1.0, 0.96, 0.89), uIvory);
  specular += sheenCol * sheenBand * (isBevel ? 0.55 : mix(0.26, 0.20, uIvory));

  // Crisp grazing rim Fresnel edge highlight
  float rim = pow(1.0 - NdotV, 3.2);
  vec3 rimCol = mix(vec3(0.58, 0.78, 1.0), vec3(1.0, 0.97, 0.91), uIvory);
  vec3 color = diffuse + specular + rimCol * rim * (isBevel ? 0.65 : 0.22);

  // Filmic tone curve + gamma
  color = color / (color + vec3(0.85));
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.15));

  fragColor = vec4(color, 1.0);
}
`;

// Minimal 4x4 matrix math (no external deps -> tiny hero entry chunk)
function mat4Perspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4Multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

function mat4TRS(rx: number, ry: number, rz: number, tx: number, ty: number, tz: number, sc: number): Float32Array {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);

  // R = Rz * Ry * Rx
  const r00 = cz * cy;
  const r01 = cz * sy * sx - sz * cx;
  const r02 = cz * sy * cx + sz * sx;
  const r10 = sz * cy;
  const r11 = sz * sy * sx + cz * cx;
  const r12 = sz * sy * cx - cz * sx;
  const r20 = -sy;
  const r21 = cy * sx;
  const r22 = cy * cx;

  return new Float32Array([
    r00 * sc, r10 * sc, r20 * sc, 0,
    r01 * sc, r11 * sc, r21 * sc, 0,
    r02 * sc, r12 * sc, r22 * sc, 0,
    tx, ty, tz, 1,
  ]);
}

function mat3NormalFromTRS(m: Float32Array, sc: number): Float32Array {
  const inv = 1 / Math.max(0.001, sc);
  return new Float32Array([
    m[0] * inv, m[1] * inv, m[2] * inv,
    m[4] * inv, m[5] * inv, m[6] * inv,
    m[8] * inv, m[9] * inv, m[10] * inv,
  ]);
}

function mat4Translate(x: number, y: number, z: number): Float32Array {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    x, y, z, 1,
  ]);
}

interface CardGeometryData {
  vertices: Float32Array;
  indices: Uint16Array;
}

// Build a true 3D rounded-rectangle card with machined chamfered metallic bevels
function buildBeveledCardGeometry(): CardGeometryData {
  const halfW = 0.825;
  const halfH = 0.52;
  const cornerR = 0.072;
  const bevel = 0.014;
  const halfT = 0.022;
  const cornerSegs = 8;

  // Perimeter points around rounded rect (CCW)
  const buildLoop = (inset: number): { x: number; y: number; nx: number; ny: number }[] => {
    const hw = halfW - inset;
    const hh = halfH - inset;
    const r = Math.max(0.01, cornerR - inset);
    const pts: { x: number; y: number; nx: number; ny: number }[] = [];
    const corners = [
      { cx: hw - r, cy: hh - r, a0: 0, a1: Math.PI / 2 },
      { cx: -hw + r, cy: hh - r, a0: Math.PI / 2, a1: Math.PI },
      { cx: -hw + r, cy: -hh + r, a0: Math.PI, a1: Math.PI * 1.5 },
      { cx: hw - r, cy: -hh + r, a0: Math.PI * 1.5, a1: Math.PI * 2 },
    ];
    for (const c of corners) {
      for (let i = 0; i <= cornerSegs; i++) {
        const a = c.a0 + ((c.a1 - c.a0) * i) / cornerSegs;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        pts.push({ x: c.cx + ca * r, y: c.cy + sa * r, nx: ca, ny: sa });
      }
    }
    return pts;
  };

  const innerLoop = buildLoop(bevel);
  const outerLoop = buildLoop(0);
  const N = innerLoop.length;

  // Stride: pos(3), norm(3), uv(2), edge(1) = 9 floats
  const verts: number[] = [];
  const idx: number[] = [];

  const pushV = (x: number, y: number, z: number, nx: number, ny: number, nz: number, edge: number) => {
    const u = (x + halfW) / (2 * halfW);
    const v = 1 - (y + halfH) / (2 * halfH);
    verts.push(x, y, z, nx, ny, nz, u, v, edge);
    return verts.length / 9 - 1;
  };

  // 1. Front flat face (fan from center)
  const frontCenter = pushV(0, 0, halfT, 0, 0, 1, 0);
  const frontInnerStart = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = innerLoop[i];
    pushV(p.x, p.y, halfT, 0, 0, 1, 0);
  }
  for (let i = 0; i < N; i++) {
    idx.push(frontCenter, frontInnerStart + i, frontInnerStart + ((i + 1) % N));
  }

  // 2. Front bevel chamfer (normals angled 45 deg outward + forward)
  const fbInner = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = innerLoop[i];
    pushV(p.x, p.y, halfT, p.nx * 0.55, p.ny * 0.55, 0.835, 1);
  }
  const fbOuter = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = outerLoop[i];
    pushV(p.x, p.y, halfT - bevel * 0.65, p.nx * 0.82, p.ny * 0.82, 0.57, 1);
  }
  for (let i = 0; i < N; i++) {
    const ni = (i + 1) % N;
    idx.push(fbInner + i, fbOuter + i, fbOuter + ni);
    idx.push(fbInner + i, fbOuter + ni, fbInner + ni);
  }

  // 3. Machined side edge band
  const sideTop = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = outerLoop[i];
    pushV(p.x, p.y, halfT - bevel * 0.65, p.nx, p.ny, 0, 1);
  }
  const sideBot = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = outerLoop[i];
    pushV(p.x, p.y, -halfT + bevel * 0.65, p.nx, p.ny, 0, 1);
  }
  for (let i = 0; i < N; i++) {
    const ni = (i + 1) % N;
    idx.push(sideTop + i, sideBot + i, sideBot + ni);
    idx.push(sideTop + i, sideBot + ni, sideTop + ni);
  }

  // 4. Back bevel chamfer
  const bbOuter = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = outerLoop[i];
    pushV(p.x, p.y, -halfT + bevel * 0.65, p.nx * 0.82, p.ny * 0.82, -0.57, 1);
  }
  const bbInner = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = innerLoop[i];
    pushV(p.x, p.y, -halfT, p.nx * 0.55, p.ny * 0.55, -0.835, 1);
  }
  for (let i = 0; i < N; i++) {
    const ni = (i + 1) % N;
    idx.push(bbOuter + i, bbInner + i, bbInner + ni);
    idx.push(bbOuter + i, bbInner + ni, bbOuter + ni);
  }

  // 5. Back flat face (CW from front => CCW from back)
  const backCenter = pushV(0, 0, -halfT, 0, 0, -1, 2);
  const backInnerStart = verts.length / 9;
  for (let i = 0; i < N; i++) {
    const p = innerLoop[i];
    pushV(p.x, p.y, -halfT, 0, 0, -1, 2);
  }
  for (let i = 0; i < N; i++) {
    idx.push(backCenter, backInnerStart + ((i + 1) % N), backInnerStart + i);
  }

  return {
    vertices: new Float32Array(verts),
    indices: new Uint16Array(idx),
  };
}

function isSoftwareWebGL(gl: WebGL2RenderingContext): boolean {
  try {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String(
      dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || ''
    ).toLowerCase();
    return /swiftshader|llvmpipe|software|mesa offscreen|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

// High-DPI Procedural Card Art (Front, Back & Bump Relief) matching Andrew.cards tactile craft
function drawCardFaceCanvas(tier: CardTier, side: 'front' | 'back', lang: 'zh' | 'en'): HTMLCanvasElement {
  const w = 768;
  const h = 484;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.scale(0.75, 0.75);

  const isIvory = tier === 'ivory';

  // 1. Brushed Metallic Base Gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 645);
  if (isIvory) {
    grad.addColorStop(0, '#eee9e0');
    grad.addColorStop(0.42, '#e2dcd1');
    grad.addColorStop(0.75, '#d5cec2');
    grad.addColorStop(1, '#e5dfd5');
  } else {
    grad.addColorStop(0, '#141d2e');
    grad.addColorStop(0.42, '#0b111f');
    grad.addColorStop(0.76, '#060a14');
    grad.addColorStop(1, '#121b2d');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 645);

  // 2. Subtle 45-degree fine brushed metal micro-grain
  ctx.save();
  ctx.globalAlpha = isIvory ? 0.055 : 0.08;
  ctx.strokeStyle = isIvory ? '#635c52' : '#9cc2f0';
  ctx.lineWidth = 1;
  for (let i = -645; i < 1024 + 645; i += 5) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - 645 * 0.85, 645);
    ctx.stroke();
  }
  ctx.restore();

  // Inner subtle precision hairline border
  ctx.strokeStyle = isIvory ? 'rgba(21, 27, 38, 0.16)' : 'rgba(248, 243, 239, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(14, 14, 1024 - 28, 645 - 28, 34);
  ctx.stroke();

  const inkStrong = isIvory ? '#141a24' : '#f6f2eb';
  const inkMuted = isIvory ? 'rgba(20, 26, 36, 0.70)' : 'rgba(226, 236, 250, 0.72)';
  const hairline = isIvory ? 'rgba(20, 26, 36, 0.22)' : 'rgba(255, 255, 255, 0.18)';

  if (side === 'back') {
    // Magnetic / signature subtle satin band
    ctx.fillStyle = isIvory ? 'rgba(22, 30, 46, 0.10)' : 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(0, 96, 1024, 102);

    ctx.strokeStyle = hairline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(70, 270);
    ctx.lineTo(1024 - 70, 270);
    ctx.moveTo(70, 470);
    ctx.lineTo(1024 - 70, 470);
    ctx.stroke();

    ctx.fillStyle = inkStrong;
    ctx.textAlign = 'center';
    ctx.font = '600 32px "Iowan Old Style", "Songti SC", Georgia, serif';
    ctx.fillText(
      lang === 'zh' ? '所有数字来自你的真实经历' : 'Every number comes from your real record.',
      512,
      362
    );
    ctx.fillStyle = inkMuted;
    ctx.font = '500 18px ui-monospace, "SF Mono", Menlo, monospace';
    ctx.fillText('100% LOCAL-FIRST  ·  ZERO CLOUD UPLOAD  ·  SHA-256 VERIFIED', 512, 412);

    ctx.fillStyle = inkMuted;
    ctx.font = '500 17px ui-monospace, "SF Mono", Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('BETTERME CAREER OS', 72, 546);
    ctx.textAlign = 'right';
    ctx.fillText(isIvory ? 'EDITION · STUDIO IVORY' : 'EDITION · OBSIDIAN VAULT', 1024 - 72, 546);
    return c;
  }

  // --- FRONT FACE (Andrew.cards architectural layout adapted to BetterMe Career Vault) ---
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(42, 126);
  ctx.lineTo(1024 - 42, 126);
  ctx.moveTo(156, 36);
  ctx.lineTo(156, 126);
  ctx.stroke();

  // Top-left geometric prism emblem
  ctx.save();
  ctx.translate(98, 80);
  ctx.strokeStyle = inkMuted;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(22, 18);
  ctx.lineTo(-22, 18);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 4, 5, 0, Math.PI * 2);
  ctx.fillStyle = inkMuted;
  ctx.fill();
  ctx.restore();

  // Top-center debossed signature title (like "LIFE WELL PLAYED")
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = '500 34px -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif';
  ctx.letterSpacing = '0.18em';
  ctx.fillStyle = isIvory ? 'rgba(255,255,255,0.72)' : 'rgba(0,0,0,0.65)';
  ctx.fillText(lang === 'zh' ? 'LOCAL CAREER VAULT' : 'VERIFIED CAREER VAULT', 512 + 24, 92);
  ctx.fillStyle = isIvory ? 'rgba(24, 30, 42, 0.52)' : 'rgba(248, 243, 239, 0.54)';
  ctx.fillText(lang === 'zh' ? 'LOCAL CAREER VAULT' : 'VERIFIED CAREER VAULT', 512 + 24, 90);
  ctx.restore();

  // Chamfered 18K Gold EMV Vault Chip (Left Center)
  const chipX = 114;
  const chipY = 250;
  const chipW = 136;
  const chipH = 104;
  const chipGrad = ctx.createLinearGradient(chipX, chipY, chipX + chipW, chipY + chipH);
  chipGrad.addColorStop(0, '#ead49d');
  chipGrad.addColorStop(0.45, '#be9a58');
  chipGrad.addColorStop(0.75, '#e2c789');
  chipGrad.addColorStop(1, '#9d7c3f');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(chipX, chipY, chipW, chipH, 16);
  ctx.fillStyle = chipGrad;
  ctx.fill();
  ctx.strokeStyle = isIvory ? 'rgba(92, 70, 32, 0.54)' : 'rgba(255, 240, 200, 0.44)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // EMV chip contact traces
  ctx.strokeStyle = 'rgba(62, 46, 20, 0.56)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(chipX + 44, chipY);
  ctx.lineTo(chipX + 44, chipY + chipH);
  ctx.moveTo(chipX + 92, chipY);
  ctx.lineTo(chipX + 92, chipY + chipH);
  ctx.moveTo(chipX, chipY + 35);
  ctx.lineTo(chipX + 44, chipY + 35);
  ctx.moveTo(chipX, chipY + 69);
  ctx.lineTo(chipX + 44, chipY + 69);
  ctx.moveTo(chipX + 92, chipY + 35);
  ctx.lineTo(chipX + chipW, chipY + 35);
  ctx.moveTo(chipX + 92, chipY + 69);
  ctx.lineTo(chipX + chipW, chipY + 69);
  ctx.roundRect(chipX + 44, chipY + 26, 48, 52, 8);
  ctx.stroke();
  ctx.restore();

  // Horizontal recessed center groove leading to right emblem
  ctx.strokeStyle = isIvory ? 'rgba(24, 30, 42, 0.14)' : 'rgba(255, 255, 255, 0.10)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(286, 302);
  ctx.lineTo(748, 302);
  ctx.stroke();

  // Right emblem
  ctx.save();
  ctx.translate(838, 282);
  ctx.strokeStyle = inkStrong;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -36);
  ctx.lineTo(32, 22);
  ctx.lineTo(-32, 22);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = isIvory ? '#141a24' : '#7dd3fc';
  ctx.beginPath();
  ctx.arc(0, 3, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = inkStrong;
  ctx.textAlign = 'center';
  ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
  ctx.fillText('BETTERME', 0, 56);
  ctx.restore();

  // Lower engraved architectural metadata grid
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(42, 456);
  ctx.lineTo(1024 - 42, 456);
  ctx.moveTo(390, 456);
  ctx.lineTo(390, 598);
  ctx.moveTo(718, 456);
  ctx.lineTo(718, 598);
  ctx.stroke();

  // Bottom-Left
  ctx.textAlign = 'left';
  ctx.fillStyle = inkStrong;
  ctx.font = '600 21px ui-monospace, "SF Mono", Menlo, monospace';
  ctx.fillText('100% ON-DEVICE · LOCAL', 72, 502);
  ctx.fillStyle = inkMuted;
  ctx.font = '500 18px ui-monospace, "SF Mono", Menlo, monospace';
  ctx.fillText('ZERO FABRICATION · [X] GUARD', 72, 536);
  ctx.fillStyle = inkStrong;
  ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillText(lang === 'zh' ? '本地唯一经历底稿' : 'SINGLE VERIFIED RECORD', 72, 580);

  // Bottom-Center
  ctx.fillStyle = inkStrong;
  ctx.font = '600 20px ui-monospace, "SF Mono", Menlo, monospace';
  ctx.fillText('119 LAYOUTS · 3D ATLAS', 422, 502);
  ctx.fillStyle = inkMuted;
  ctx.font = '500 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillText(lang === 'zh' ? '全平台版本同步零偏差' : 'Zero Multi-Portal Drift', 422, 536);
  ctx.fillStyle = inkMuted;
  ctx.font = '500 16px ui-monospace, "SF Mono", Menlo, monospace';
  ctx.fillText('RELEASE  v1.4.2', 422, 580);

  // Bottom-Right
  ctx.textAlign = 'right';
  ctx.fillStyle = inkMuted;
  ctx.font = '600 17px ui-monospace, "SF Mono", Menlo, monospace';
  ctx.fillText(isIvory ? 'STUDIO IVORY' : 'OBSIDIAN VAULT', 1024 - 72, 502);
  ctx.fillStyle = inkMuted;
  ctx.font = 'italic 22px "Iowan Old Style", Georgia, serif';
  ctx.fillText('by BetterMe', 1024 - 72, 534);
  ctx.fillStyle = inkStrong;
  ctx.font = '700 32px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
  ctx.fillText('OS', 1024 - 72, 584);

  return c;
}

function drawBumpCanvas(): HTMLCanvasElement {
  const w = 384;
  const h = 242;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.scale(0.75, 0.75);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 322);

  ctx.strokeStyle = '#484848';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(21, 63);
  ctx.lineTo(512 - 21, 63);
  ctx.moveTo(78, 18);
  ctx.lineTo(78, 63);
  ctx.moveTo(143, 151);
  ctx.lineTo(374, 151);
  ctx.moveTo(21, 228);
  ctx.lineTo(512 - 21, 228);
  ctx.moveTo(195, 228);
  ctx.lineTo(195, 299);
  ctx.moveTo(359, 228);
  ctx.lineTo(359, 299);
  ctx.stroke();

  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.roundRect(57, 125, 68, 52, 8);
  ctx.fill();

  ctx.strokeStyle = '#505050';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(79, 125);
  ctx.lineTo(79, 177);
  ctx.moveTo(103, 125);
  ctx.lineTo(103, 177);
  ctx.moveTo(57, 142);
  ctx.lineTo(79, 142);
  ctx.moveTo(57, 160);
  ctx.lineTo(79, 160);
  ctx.moveTo(103, 142);
  ctx.lineTo(125, 142);
  ctx.moveTo(103, 160);
  ctx.lineTo(125, 160);
  ctx.stroke();

  ctx.strokeStyle = '#c8c8c8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(419, 123);
  ctx.lineTo(435, 152);
  ctx.lineTo(403, 152);
  ctx.closePath();
  ctx.stroke();

  return c;
}

function createGLTexture(gl: WebGL2RenderingContext, source: HTMLCanvasElement, repeat = false): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  return tex;
}

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function mountPbrCard(
  canvas: HTMLCanvasElement,
  initialTier: CardTier = 'obsidian',
  lang: 'zh' | 'en' = 'zh'
): PbrCardController | null {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  const geo = buildBeveledCardGeometry();
  const vao = gl.createVertexArray();
  const vbo = gl.createBuffer();
  const ebo = gl.createBuffer();
  if (!vao || !vbo || !ebo) return null;

  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, geo.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.indices, gl.STATIC_DRAW);

  const stride = 9 * 4;
  const aPos = gl.getAttribLocation(prog, 'aPos');
  const aNorm = gl.getAttribLocation(prog, 'aNorm');
  const aUv = gl.getAttribLocation(prog, 'aUv');
  const aEdge = gl.getAttribLocation(prog, 'aEdge');

  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0);
  gl.enableVertexAttribArray(aNorm);
  gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, stride, 3 * 4);
  gl.enableVertexAttribArray(aUv);
  gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, stride, 6 * 4);
  gl.enableVertexAttribArray(aEdge);
  gl.vertexAttribPointer(aEdge, 1, gl.FLOAT, false, stride, 8 * 4);
  gl.bindVertexArray(null);

  const softwareGpu = isSoftwareWebGL(gl);

  // Lazy-build textures so initial mount generates ONLY the active front face + bump (<12ms)
  const textures: {
    obsidianFront: WebGLTexture | null;
    obsidianBack: WebGLTexture | null;
    ivoryFront: WebGLTexture | null;
    ivoryBack: WebGLTexture | null;
    bump: WebGLTexture | null;
  } = {
    obsidianFront: initialTier === 'obsidian' ? createGLTexture(gl, drawCardFaceCanvas('obsidian', 'front', lang)) : null,
    obsidianBack: null,
    ivoryFront: initialTier === 'ivory' ? createGLTexture(gl, drawCardFaceCanvas('ivory', 'front', lang)) : null,
    ivoryBack: null,
    bump: createGLTexture(gl, drawBumpCanvas()),
  };

  const ensureTierTextures = (tier: CardTier) => {
    if (tier === 'obsidian') {
      if (!textures.obsidianFront) textures.obsidianFront = createGLTexture(gl, drawCardFaceCanvas('obsidian', 'front', lang));
      if (!textures.obsidianBack) textures.obsidianBack = createGLTexture(gl, drawCardFaceCanvas('obsidian', 'back', lang));
    } else {
      if (!textures.ivoryFront) textures.ivoryFront = createGLTexture(gl, drawCardFaceCanvas('ivory', 'front', lang));
      if (!textures.ivoryBack) textures.ivoryBack = createGLTexture(gl, drawCardFaceCanvas('ivory', 'back', lang));
    }
  };

  const uModel = gl.getUniformLocation(prog, 'uModel');
  const uViewProj = gl.getUniformLocation(prog, 'uViewProj');
  const uNormMat = gl.getUniformLocation(prog, 'uNormMat');
  const uFrontTex = gl.getUniformLocation(prog, 'uFrontTex');
  const uBackTex = gl.getUniformLocation(prog, 'uBackTex');
  const uBumpTex = gl.getUniformLocation(prog, 'uBumpTex');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uIvory = gl.getUniformLocation(prog, 'uIvory');
  const uPointer = gl.getUniformLocation(prog, 'uPointer');
  const uCamPos = gl.getUniformLocation(prog, 'uCamPos');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentTier: CardTier = initialTier;
  let pendingTier: CardTier = initialTier;
  let ivoryBlend = initialTier === 'ivory' ? 1 : 0;

  // Interactive spring states
  let targetPtrX = 0;
  let targetPtrY = 0;
  let ptrX = 0;
  let ptrY = 0;
  let scrollProgress = 0;
  let flipAngle = 0;
  let flipTarget = 0;
  let flipSwapped = true;

  let destroyed = false;
  let inView = true;
  let rafId = 0;
  let demandUntil = 0;
  let startTime = performance.now();
  let lastFrame = startTime;
  const camZ = 3.25;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = softwareGpu ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(200, Math.round(rect.width * dpr));
    const h = Math.max(140, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
  };

  const drawFrame = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    const t = (now - startTime) / 1000;

    const damp = 1 - Math.exp(-7.5 * dt);
    ptrX += (targetPtrX - ptrX) * damp;
    ptrY += (targetPtrY - ptrY) * damp;

    // 360-degree spin flip with mid-turn material swap at edge-on
    if (Math.abs(flipTarget - flipAngle) > 0.002) {
      flipAngle += (flipTarget - flipAngle) * (1 - Math.exp(-5.8 * dt));
      if (!flipSwapped && Math.abs(flipTarget - flipAngle) < Math.PI * 1.15) {
        currentTier = pendingTier;
        flipSwapped = true;
      }
    } else {
      flipAngle = flipTarget;
      currentTier = pendingTier;
      flipSwapped = true;
    }

    const targetIvory = currentTier === 'ivory' ? 1 : 0;
    ivoryBlend += (targetIvory - ivoryBlend) * (1 - Math.exp(-8 * dt));

    const sMid = Math.sin(Math.min(1, scrollProgress * 1.35) * Math.PI);
    const idleRx = prefersReduced || softwareGpu ? 0 : Math.sin(t * 0.9) * 0.032;
    const idleRy = prefersReduced || softwareGpu ? 0 : Math.cos(t * 0.7) * 0.045;
    const idleTy = prefersReduced || softwareGpu ? 0 : Math.sin(t * 1.15) * 0.025;

    const rx = ptrY * 0.24 + idleRx - sMid * 0.14;
    const ry = ptrX * 0.34 + idleRy + flipAngle + sMid * 0.44;
    const rz = -ptrX * 0.035 + sMid * 0.055;
    const sc = 1.0 + sMid * 0.06;

    resize();
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    const aspect = canvas.width / Math.max(1, canvas.height);
    const proj = mat4Perspective((34 * Math.PI) / 180, aspect, 0.1, 20);
    const view = mat4Translate(0, 0, -camZ);
    const viewProj = mat4Multiply(proj, view);
    const model = mat4TRS(rx, ry, rz, 0, idleTy, 0, sc);
    const normMat = mat3NormalFromTRS(model, sc);

    gl.useProgram(prog);
    gl.uniformMatrix4fv(uModel, false, model);
    gl.uniformMatrix4fv(uViewProj, false, viewProj);
    gl.uniformMatrix3fv(uNormMat, false, normMat);
    gl.uniform1f(uTime, prefersReduced || softwareGpu ? 0.55 : t);
    gl.uniform1f(uIvory, ivoryBlend);
    gl.uniform2f(uPointer, ptrX, ptrY);
    gl.uniform3f(uCamPos, 0, 0, camZ);

    const frontTex = currentTier === 'ivory' ? textures.ivoryFront : textures.obsidianFront;
    const backTex = currentTier === 'ivory' ? (textures.ivoryBack || textures.ivoryFront) : (textures.obsidianBack || textures.obsidianFront);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, frontTex);
    gl.uniform1i(uFrontTex, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, backTex);
    gl.uniform1i(uBackTex, 1);

    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, textures.bump);
    gl.uniform1i(uBumpTex, 2);

    gl.bindVertexArray(vao);
    gl.drawElements(gl.TRIANGLES, geo.indices.length, gl.UNSIGNED_SHORT, 0);
    gl.bindVertexArray(null);
  };

  const loop = (now: number) => {
    if (destroyed || !inView) {
      rafId = 0;
      return;
    }
    if (!document.querySelector('dialog[open]')) {
      drawFrame(now);
    }
    const needsSoftwareFrames =
      softwareGpu &&
      (now < demandUntil ||
        Math.abs(flipTarget - flipAngle) > 0.005 ||
        Math.abs(targetPtrX - ptrX) > 0.005 ||
        Math.abs(targetPtrY - ptrY) > 0.005);

    if (!prefersReduced && (!softwareGpu || needsSoftwareFrames)) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  };

  const start = (burstMs = 0) => {
    if (destroyed || !inView) return;
    if (burstMs > 0) demandUntil = Math.max(demandUntil, performance.now() + burstMs);
    if (prefersReduced) {
      drawFrame(performance.now());
      return;
    }
    if (!rafId) {
      lastFrame = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  };

  const viewObs = new IntersectionObserver(
    (entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView) {
        if (softwareGpu) drawFrame(performance.now());
        else start();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: '120px 0px', threshold: 0.01 }
  );
  viewObs.observe(canvas);

  const resizeObs = new ResizeObserver(() => {
    if (inView && (prefersReduced || softwareGpu)) drawFrame(performance.now());
  });
  resizeObs.observe(canvas);

  // Paint initial crisp PBR 3D frame immediately; hardware GPUs run continuous 60fps, software GPUs animate on interaction
  drawFrame(performance.now());
  canvas.dataset.pbrReady = 'true';
  if (!softwareGpu) start();

  return {
    setTier(tier: CardTier, flip = true) {
      ensureTierTextures(currentTier);
      ensureTierTextures(tier);
      pendingTier = tier;
      if (flip && !prefersReduced) {
        flipTarget += Math.PI * 2;
        flipSwapped = false;
      } else {
        currentTier = tier;
        ivoryBlend = tier === 'ivory' ? 1 : 0;
        flipSwapped = true;
        if (prefersReduced) drawFrame(performance.now());
      }
      start(1100);
    },
    setScrollState(progress: number) {
      scrollProgress = Math.min(1, Math.max(0, progress));
      if (inView) {
        if (prefersReduced || softwareGpu) drawFrame(performance.now());
        else start();
      }
    },
    setPointer(nx: number, ny: number) {
      targetPtrX = Math.max(-1, Math.min(1, nx));
      targetPtrY = Math.max(-1, Math.min(1, ny));
      if (inView) {
        if (prefersReduced) drawFrame(performance.now());
        else start(450);
      }
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      viewObs.disconnect();
      resizeObs.disconnect();
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ebo);
      gl.deleteVertexArray(vao);
      Object.values(textures).forEach((t) => t && gl.deleteTexture(t));
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
