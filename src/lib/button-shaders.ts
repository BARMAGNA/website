// Adapted from the supplied Nexus Tactile Fluidics and Valence Induction buttons.
export const buttonVertex = `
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

export const tactileFragment = `${shared}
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
  vec3 col = mix(u_surface, u_depth, uv.y * 0.4);
  float inside = smoothstep(0.0, 0.012, d);
  float depth = clamp(d / max(u_level, 0.001), 0.0, 1.0);
  vec3 liquid = mix(u_primary * 0.6, u_depth, depth);
  float caustic = fbm(vec2(x * 4.2, (uv.y + t * 0.14) * 4.2));
  liquid *= 0.8 + 0.42 * caustic;
  liquid += u_primary * 0.15 * pow(max(0.0, d * 3.0), 1.5) * u_slosh;
  col = mix(col, liquid, inside);
  col += u_primary * exp(-abs(d) * 80.0) * 0.55;
  col += u_foreground * exp(-abs(d) * 220.0) * 0.4;
  vec2 e = uv * (1.0 - uv);
  col *= 0.55 + 0.45 * pow(e.x * e.y * 16.0, 0.22);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const inductionFragment = `${shared}
uniform float u_arcs, u_flash;
float sdRBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float ar = u_res.x / u_res.y;
  // Canvas extends beyond the control so the electrical halo has breathing room.
  vec2 hs = vec2(ar * 0.5 - 0.18, 0.5 - 0.18);
  float d = sdRBox(p, hs, 0.16);
  float t = u_time;
  float hover = clamp(u_arcs / 6.0, 0.0, 1.0);
  float charge = max(u_arcs - 5.8, 0.0);
  float plate = 1.0 - smoothstep(-0.004, 0.004, d);
  // Keep the plate inside its rounded boundary; the extended canvas carries light only.
  vec3 col = (u_surface + u_depth * 0.2 * fbm(p * 9.0)) * plate;
  col += u_primary * 0.09 * exp(min(d, 0.0) * 9.0) * (0.25 + hover * 0.6) * plate;
  float a = atan(p.y, p.x);
  vec3 arcs = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float w = clamp(u_arcs - fi, 0.0, 1.0);
    float n = fbm(vec2(a * 2.4 + fi * 11.3, t * (1.6 + fi * 0.27) + fi * 53.1));
    float off = (n - 0.5) * (0.11 + u_flash * 0.1);
    float seg = smoothstep(0.35, 0.75, noise(vec2(a * 1.8 + fi * 7.7, t * (0.9 + fi * 0.13) + fi * 19.0)));
    seg = 0.3 + 0.7 * seg;
    float g = 0.0042 / (abs(d + off) + 0.006);
    arcs += (u_primary * g + mix(u_primary, u_warm, 0.12) * g * g * 0.55) * w * seg;
  }
  float mask = 1.0 - smoothstep(0.04, 0.15, d);
  // Exponential falloff removes the broad rectangular wash outside the button.
  mask *= exp(-max(d, 0.0) * 45.0);
  col += arcs * (0.6 + 0.4 * hover + charge * 0.18) * mask;
  float ring = 0.006 / (abs(d) + 0.006);
  col += u_foreground * ring * u_flash * 1.5 * mask;
  col += u_warm * u_flash * 0.16 * mask;
  float alpha = max(plate, clamp(length(arcs) * 0.65 + ring * u_flash, 0.0, 1.0)) * mask;
  gl_FragColor = vec4(col, alpha);
}
`;
