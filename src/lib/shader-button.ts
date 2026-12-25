// The two button effects from the first version of the site (Tactile Fluidics
// and Valence Induction), drawn without a library. One WebGL context serves
// every button: each is drawn off screen and copied to its own small canvas.

export type ButtonEffect = "liquid" | "charge";
type Colour = readonly [number, number, number];

const colours = {
  sage: [0.561, 0.686, 0.604],
  amber: [0.839, 0.573, 0.204],
  ivory: [0.961, 0.949, 0.914],
  card: [0.067, 0.086, 0.09],
  sageDepth: [0.12, 0.19, 0.155],
  amberDepth: [0.29, 0.165, 0.035],
} as const satisfies Record<string, Colour>;

export type ButtonTone = "sage" | "amber";

/** Room around a charged button for its light, in CSS pixels. */
export const chargeBleed = 12;

const vertex = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const shared = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_primary, u_surface, u_depth, u_foreground, u_warm;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x),
             mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(11.3, 7.1); a *= 0.5; }
  return v;
}
`;

const liquid = `${shared}
uniform float u_level, u_tilt, u_slosh;
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float x = uv.x * u_res.x / u_res.y;
  float t = u_time;
  float amp = 0.012 + u_slosh * 0.045;
  float surf = u_level + u_tilt * (uv.x - 0.5) * 0.34
    + amp * sin(x * 5.1 + t * 4.6)
    + amp * 0.62 * sin(x * 9.7 - t * 6.8 + 1.7)
    + amp * 0.38 * sin(x * 14.3 + t * 8.9 + 4.2);
  float d = surf - uv.y;
  // The empty part of the glass, light enough for the label to read.
  vec3 col = mix(u_depth, u_primary, 0.32 + uv.y * 0.2);
  float inside = smoothstep(0.0, 0.012, d);
  float depth = clamp(d / max(u_level, 0.001), 0.0, 1.0);
  vec3 body = mix(u_primary * 1.12, u_primary * 0.86, depth);
  float caustic = fbm(vec2(x * 4.2, (uv.y + t * 0.14) * 4.2));
  body *= 0.84 + 0.36 * caustic;
  body += u_primary * 0.05 * pow(max(0.0, d * 3.0), 1.5) * u_slosh;
  col = mix(col, body, inside);
  col += u_foreground * exp(-abs(d) * 60.0) * 0.3;
  col += u_foreground * exp(-abs(d) * 220.0) * 0.5;
  vec2 e = uv * (1.0 - uv);
  col *= 0.8 + 0.2 * pow(e.x * e.y * 16.0, 0.22);
  gl_FragColor = vec4(col, 1.0);
}
`;

const charge = `${shared}
uniform float u_arcs, u_flash, u_bleed;
float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time;
  // The canvas is larger than the button, so its light has room to fall off.
  vec2 size = vec2(u_res.x / u_res.y * 0.5 - u_bleed, 0.5 - u_bleed);
  float d = box(p, size, size.y);
  float hover = clamp(u_arcs / 6.0, 0.0, 1.0);
  float extra = max(u_arcs - 5.8, 0.0);
  float plate = 1.0 - smoothstep(-0.004, 0.004, d);
  vec3 col = (u_surface + u_depth * 0.2 * fbm(p * 9.0)) * plate;
  col += u_primary * 0.09 * exp(min(d, 0.0) * 9.0) * (0.25 + hover * 0.6) * plate;
  // Noise is read around a circle, so the light has no seam.
  vec2 around = normalize(p + 1e-5) * 1.9;
  vec3 arcs = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float w = clamp(u_arcs - fi, 0.0, 1.0);
    float n = fbm(around * 1.5 + vec2(fi * 11.3, t * (1.1 + fi * 0.2) + fi * 53.1));
    float off = (n - 0.5) * (0.11 + u_flash * 0.1);
    float seg = smoothstep(0.35, 0.75, noise(around + vec2(fi * 7.7, t * (0.7 + fi * 0.1) + fi * 19.0)));
    seg = 0.3 + 0.7 * seg;
    float g = 0.0042 / (abs(d + off) + 0.006);
    arcs += (u_primary * g + mix(u_primary, u_warm, 0.12) * g * g * 0.55) * w * seg;
  }
  float mask = 1.0 - smoothstep(0.04, 0.15, d);
  mask *= exp(-max(d, 0.0) * 45.0);
  col += arcs * (0.6 + 0.4 * hover + extra * 0.18) * mask;
  float ring = 0.006 / (abs(d) + 0.006);
  col += u_foreground * ring * u_flash * 1.5 * mask;
  col += u_warm * u_flash * 0.16 * mask;
  float alpha = max(plate, clamp(length(arcs) * 0.65 + ring * u_flash, 0.0, 1.0)) * mask;
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

const uniformNames = [
  "u_res",
  "u_time",
  "u_level",
  "u_tilt",
  "u_slosh",
  "u_arcs",
  "u_flash",
  "u_bleed",
  "u_primary",
  "u_surface",
  "u_depth",
  "u_foreground",
  "u_warm",
] as const;
type Uniforms = Record<
  (typeof uniformNames)[number],
  WebGLUniformLocation | null
>;

type Studio = {
  gl: WebGLRenderingContext;
  canvas: HTMLCanvasElement;
  programs: Record<ButtonEffect, WebGLProgram>;
  uniforms?: Record<ButtonEffect, Uniforms>;
};

let studio: Studio | null | undefined;

function build(gl: WebGLRenderingContext, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "position");
  gl.linkProgram(program);
  return program;
}

function openStudio(): Studio | null {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  // A lost context leaves the plain buttons underneath.
  canvas.addEventListener("webglcontextlost", () => {
    studio = null;
    for (const button of buttons) delete button.element.dataset.lit;
  });
  return {
    gl,
    canvas,
    programs: { liquid: build(gl, liquid), charge: build(gl, charge) },
  };
}

/** Asking a program for its uniforms too early freezes the page. */
function isLinked({ gl, programs }: Studio) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  return (
    !parallel ||
    Object.values(programs).every((program) =>
      gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR),
    )
  );
}

function readUniforms({ gl, programs }: Studio) {
  const read = (program: WebGLProgram) =>
    Object.fromEntries(
      uniformNames.map((name) => [name, gl.getUniformLocation(program, name)]),
    ) as Uniforms;
  return { liquid: read(programs.liquid), charge: read(programs.charge) };
}

type Button = {
  element: HTMLElement;
  context: CanvasRenderingContext2D;
  effect: ButtonEffect;
  tone: ButtonTone;
  isVisible: boolean;
  isActive: boolean;
  width: number;
  height: number;
  level: number;
  gulp: number;
  slosh: number;
  tilt: number;
  tiltTarget: number;
  lastX: number | null;
  arcs: number;
  flash: number;
  time: number;
};

const buttons = new Set<Button>();
let frame = 0;
let previous = 0;

function advance(button: Button, dt: number) {
  const settle = (rate: number) => 1 - Math.exp(-rate * dt);
  button.slosh *= Math.exp(-1.5 * dt);
  button.gulp *= Math.exp(-1.1 * dt);
  button.flash *= Math.exp(-3.6 * dt);
  button.tilt += (button.tiltTarget - button.tilt) * settle(5);
  const rest = button.isActive ? 0.92 : 0.82;
  button.level += (rest - 0.45 * button.gulp - button.level) * settle(5.5);
  button.arcs += ((button.isActive ? 5.8 : 2.4) - button.arcs) * settle(5);
  button.time += dt * (0.6 + (button.arcs / 6) * 1.1 + button.flash * 1.8);
}

function render(button: Button, { gl, canvas, programs, uniforms }: Studio) {
  if (!uniforms) return;
  const { width, height, effect, tone } = button;
  const at = uniforms[effect];
  gl.viewport(0, 0, width, height);
  gl.useProgram(programs[effect]);
  gl.uniform2f(at.u_res, width, height);
  gl.uniform1f(at.u_time, button.time);
  gl.uniform1f(at.u_level, button.level);
  gl.uniform1f(at.u_tilt, button.tilt);
  gl.uniform1f(at.u_slosh, button.slosh);
  gl.uniform1f(at.u_arcs, button.arcs);
  gl.uniform1f(at.u_flash, button.flash);
  const full = button.element.offsetHeight + 2 * chargeBleed;
  gl.uniform1f(at.u_bleed, chargeBleed / full);
  gl.uniform3fv(at.u_primary, colours[tone]);
  gl.uniform3fv(at.u_surface, colours.card);
  gl.uniform3fv(at.u_depth, colours[`${tone}Depth`]);
  gl.uniform3fv(at.u_foreground, colours.ivory);
  gl.uniform3fv(at.u_warm, colours.amber);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  button.context.clearRect(0, 0, width, height);
  // WebGL counts from the bottom, so the drawing is in the lower corner.
  const top = canvas.height - height;
  button.context.drawImage(canvas, 0, top, width, height, 0, 0, width, height);
  button.element.dataset.lit = "";
}

function paint(shown: readonly Button[], studio: Studio) {
  // The shared canvas only ever grows, because resizing it is slow.
  const width = Math.max(...shown.map((button) => button.width));
  const height = Math.max(...shown.map((button) => button.height));
  if (studio.canvas.width < width) studio.canvas.width = width;
  if (studio.canvas.height < height) studio.canvas.height = height;
  for (const button of shown) render(button, studio);
}

function draw(now: number) {
  frame = 0;
  const visible = [...buttons].filter(({ isVisible, width }) => {
    return isVisible && width > 0;
  });
  if (!visible.length || document.hidden) return;
  studio ??= studio === undefined ? openStudio() : null;
  if (!studio) return;
  if (!studio.uniforms && isLinked(studio)) {
    studio.uniforms = readUniforms(studio);
  }
  if (studio.uniforms) {
    const dt = Math.min(0.05, (now - previous) / 1000);
    previous = now;
    for (const button of visible) advance(button, dt);
    paint(visible, studio);
  }
  frame = requestAnimationFrame(draw);
}

function wake() {
  if (!frame && buttons.size) {
    previous = performance.now();
    frame = requestAnimationFrame(draw);
  }
}

/** Lights one button. Returns the clean-up. */
export function lightButton(
  element: HTMLElement,
  canvas: HTMLCanvasElement,
  effect: ButtonEffect,
  tone: ButtonTone,
) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const abort = new AbortController();
  const { signal } = abort;
  const button: Button = {
    element,
    context,
    effect,
    tone,
    isVisible: false,
    isActive: false,
    width: 0,
    height: 0,
    level: 0.82,
    gulp: 0,
    slosh: 0.4,
    tilt: 0,
    tiltTarget: 0,
    lastX: null,
    arcs: 2.4,
    flash: 0,
    time: Math.random() * 20,
  };
  const bleed = effect === "charge" ? 2 * chargeBleed : 0;

  const size = new ResizeObserver(() => {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = element.offsetWidth
      ? Math.round((element.offsetWidth + bleed) * scale)
      : 0;
    const height = Math.round((element.offsetHeight + bleed) * scale);
    if (width === button.width && height === button.height) return;
    button.width = canvas.width = width;
    button.height = canvas.height = height;
    // A new size empties the canvas, so it is drawn again in the same frame.
    if (width && studio?.uniforms) paint([button], studio);
    wake();
  });
  const visibility = new IntersectionObserver((entries) => {
    button.isVisible = entries[entries.length - 1].isIntersecting;
    wake();
  });
  size.observe(element);
  visibility.observe(element);

  const listen = (type: string, run: (event: PointerEvent) => void) =>
    element.addEventListener(type, run as EventListener, { signal });
  listen("pointerenter", () => {
    button.isActive = true;
    button.slosh = Math.min(1.4, button.slosh + 0.5);
  });
  listen("pointerleave", () => {
    button.isActive = element.matches(":focus-visible");
    button.lastX = null;
    button.tiltTarget = 0;
  });
  listen("pointermove", (event) => {
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / Math.max(1, bounds.width);
    if (button.lastX !== null) {
      const moved = Math.abs(x - button.lastX) * 2.6;
      button.slosh = Math.min(1.4, button.slosh + moved);
    }
    button.lastX = x;
    button.tiltTarget = (x - 0.5) * 2;
  });
  listen("focus", () => {
    button.isActive = element.matches(":focus-visible");
    button.slosh = Math.min(1.4, button.slosh + 0.5);
  });
  listen("blur", () => {
    button.isActive = false;
  });
  listen("click", () => {
    button.gulp = 1;
    button.flash = 1;
    button.slosh = Math.min(1.4, button.slosh + 0.7);
  });
  document.addEventListener("visibilitychange", wake, { signal });
  buttons.add(button);

  return () => {
    abort.abort();
    size.disconnect();
    visibility.disconnect();
    buttons.delete(button);
    delete element.dataset.lit;
  };
}
