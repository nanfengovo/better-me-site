export interface AtmosphereCanvasController {
  setWarmth: (warm: number) => void; // 0 = cool/obsidian/ocean, 1 = warm/dawn/amber
  destroy: () => void;
}

const FULLSCREEN_VERT = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

// Organic Underwater Caustic Wave Field Shader (#compare — Andrew.cards #card-tiers)
const CAUSTICS_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform float uTime;
uniform float uWarm; // 0 = Deep Ocean (#071a32), 1 = Warm Bronze Amber (#ad835d)
out vec4 fragColor;

// Classic refractive caustic interference network
float causticLayer(vec2 uv, float t) {
  vec2 p = mod(uv * 6.2831853, 6.2831853) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.0055;
  for (int n = 0; n < 4; n++) {
    float tn = t * (1.0 - (3.2 / float(n + 1)));
    i = p + vec2(
      cos(tn - i.x) + sin(tn + i.y),
      sin(tn - i.y) + cos(tn + i.x)
    );
    c += 1.0 / max(0.001, length(vec2(
      p.x / (sin(i.x + tn) / inten),
      p.y / (cos(i.y + tn) / inten)
    )));
  }
  c /= 4.0;
  c = 1.15 - pow(c, 1.38);
  return pow(clamp(abs(c), 0.0, 1.0), 7.5);
}

void main() {
  // Diagonal warped ocean coordinate space sweeping softly upward-right
  vec2 uv = vUv * vec2(1.45, 0.95);
  float t = uTime * 0.22;

  float c1 = causticLayer(uv + vec2(t * 0.05, -t * 0.03), t);
  float c2 = causticLayer(uv * 1.32 - vec2(t * 0.04, t * 0.025) + 0.37, t * 0.85);
  float net = clamp(c1 * 0.65 + c2 * 0.55, 0.0, 1.0);

  // Diagonal illuminated caustic corridor cutting across the stage (matching Andrew.cards #card-tiers)
  float diag = vUv.x * 0.72 + (1.0 - vUv.y) * 0.55;
  float beam = exp(-pow((diag - 0.64) * 2.15, 2.0));
  float bottomWave = smoothstep(0.0, 0.52, 1.0 - vUv.y) * 0.55 + 0.45;
  float energy = (net * (0.48 + beam * 0.95) + beam * 0.16) * bottomWave;

  // Soft edge vignette so the caustic field melts seamlessly into section borders
  float edgeFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x)
                 * smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
  energy *= edgeFade;

  vec3 oceanCol = mix(vec3(0.16, 0.42, 0.72), vec3(0.56, 0.82, 1.0), clamp(net * 1.25, 0.0, 1.0));
  vec3 amberCol = mix(vec3(0.74, 0.50, 0.28), vec3(1.0, 0.88, 0.66), clamp(net * 1.25, 0.0, 1.0));
  vec3 col = mix(oceanCol, amberCol, uWarm);

  float alpha = clamp(energy * 0.92, 0.0, 0.9);
  fragColor = vec4(col * alpha, alpha);
}
`;

function mountShaderCanvas(
  canvas: HTMLCanvasElement,
  fragSrc: string,
  internalW: number,
  internalH: number,
  initialWarm = 0
): AtmosphereCanvasController | null {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, FULLSCREEN_VERT);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  canvas.width = internalW;
  canvas.height = internalH;
  gl.viewport(0, 0, internalW, internalH);

  const vao = gl.createVertexArray();
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uWarm = gl.getUniformLocation(prog, 'uWarm');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const softwareGpu = (() => {
    try {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const r = String(
        dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || ''
      ).toLowerCase();
      return /swiftshader|llvmpipe|software|mesa offscreen|basic render/i.test(r);
    } catch {
      return false;
    }
  })();

  let warmTarget = initialWarm;
  let warmCurr = initialWarm;
  let destroyed = false;
  let inView = true;
  let rafId = 0;
  const t0 = performance.now();
  let lastDraw = 0;

  const render = (now: number) => {
    const dt = Math.min(0.08, Math.max(0.01, (now - (lastDraw || now)) / 1000));
    lastDraw = now;
    warmCurr += (warmTarget - warmCurr) * (1 - Math.exp(-7.5 * dt));

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform1f(uTime, prefersReduced || softwareGpu ? 3.2 : (now - t0) / 1000);
    gl.uniform1f(uWarm, warmCurr);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  };

  // Hardware GPUs run smooth ~30fps ambient shader; software GPUs render crisp frame & animate transitions on demand
  const loop = (now: number) => {
    if (destroyed || !inView) {
      rafId = 0;
      return;
    }
    if (now - lastDraw >= 32 && !document.querySelector('dialog[open]')) {
      render(now);
    }
    const transitioning = Math.abs(warmTarget - warmCurr) > 0.01;
    if (!prefersReduced && (!softwareGpu || transitioning)) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  };

  const start = () => {
    if (destroyed || !inView) return;
    if (prefersReduced) {
      render(performance.now());
      return;
    }
    if (!rafId) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const obs = new IntersectionObserver(
    (entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView) {
        if (softwareGpu) render(performance.now());
        else start();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: '150px 0px', threshold: 0.01 }
  );
  obs.observe(canvas);

  render(performance.now());
  canvas.dataset.shaderReady = 'true';
  if (!softwareGpu) start();

  return {
    setWarmth(warm: number) {
      warmTarget = Math.max(0, Math.min(1, warm));
      if (prefersReduced || softwareGpu) {
        warmCurr = warmTarget;
        render(performance.now());
      } else {
        start();
      }
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      obs.disconnect();
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

export function mountCausticsCanvas(canvas: HTMLCanvasElement, initialWarm = 0) {
  return mountShaderCanvas(canvas, CAUSTICS_FRAG, 340, 210, initialWarm);
}
