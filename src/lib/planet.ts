// The planet, drawn with plain WebGL 2: an analytic sphere with its halo, one
// hexagon per land cell, and routes that travel as light. It keeps the look of
// the first three.js globe at a small part of its weight.

export type PlanetCity = {
  readonly lat: number;
  readonly lng: number;
  readonly altitude: number;
  readonly color: string;
};

export type PlanetView = {
  /** Centre and radius in CSS pixels of the canvas. */
  x: number;
  y: number;
  radius: number;
  /** The point facing the viewer, in degrees. */
  lat: number;
  lng: number;
  /** Seconds, for the routes and the pulse on the origin. */
  time: number;
  /** 0 hides the routes, 1 shows them. */
  routes: number;
  /** 0 is the detailed planet, 1 a plain bright disc for very small sizes. */
  solid: number;
};

const common = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec3 uBody;
uniform mat3 uSpin;
uniform float uTime;
const float D = 3.37;
const float S = 0.31073;
const vec3 LIGHT = normalize(vec3(-0.42, 0.62, 0.66));
vec4 toClip(vec2 px) { return vec4(px / uSize * vec2(2, -2) + vec2(-1, 1), 0, 1); }
vec2 project(vec3 p) { return uBody.xy + vec2(1, -1) * p.xy / (D - p.z) / S * uBody.z; }
`;

const bodyVertex = `${common}
out vec2 vAt;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vAt = corner * 1.75;
  gl_Position = toClip(uBody.xy + vec2(1, -1) * vAt * uBody.z);
}`;

const bodyFragment = `${common}
uniform vec3 uOrigin;
uniform float uSolid;
uniform float uRoutes;
in vec2 vAt;
out vec4 color;
void main() {
  float d = length(vAt);
  float px = 1.0 / uBody.z;
  float inside = 1.0 - smoothstep(1.0 - px, 1.0 + px, d);
  vec3 ray = normalize(vec3(vAt * S, -1.0));
  float b = D * ray.z;
  vec3 n = normalize(vec3(0, 0, D) + ray * (-b - sqrt(max(b * b - D * D + 1.0, 0.0))));
  float light = clamp(dot(n, LIGHT) * 0.75 + 0.25, 0.0, 1.0);
  float rim = pow(clamp(1.0 - dot(n, -ray), 0.0, 1.0), 3.2);
  vec3 sea = mix(vec3(0.008, 0.043, 0.027), vec3(0.055, 0.125, 0.09), light);
  sea += vec3(0.69, 0.84, 0.74) * rim * (0.22 + 0.78 * smoothstep(-0.5, 0.9, n.y));
  float away = acos(clamp(dot(n, uSpin * uOrigin), -1.0, 1.0));
  float wave = fract(uTime * 0.38);
  float ring = smoothstep(0.012, 0.0, abs(away - wave * 0.13)) * (1.0 - wave);
  sea += vec3(0.945, 0.714, 0.416) * ring * uRoutes;
  sea = mix(sea, vec3(0.56, 0.72, 0.62) * (0.55 + 0.75 * light) + rim * 0.35, uSolid);
  float out1 = max(d - 1.0, 0.0);
  float lift = 0.5 + 0.5 * smoothstep(-0.9, 0.8, vAt.y);
  float halo = (exp(-out1 * 16.0) * 0.7 + exp(-out1 * 4.6) * 0.26) * lift;
  halo *= smoothstep(0.75, 0.35, out1) * (1.0 - 0.45 * uSolid);
  vec3 glow = vec3(0.62, 0.80, 0.68) * halo;
  color = vec4(mix(glow, sea, inside), mix(halo, 1.0, inside));
}`;

const dotVertex = `${common}
layout(location = 0) in vec2 aPlace;
layout(location = 1) in vec4 aTint;
uniform float uDot;
out vec4 vTint;
out float vEdge;
void main() {
  float lng = aPlace.x * 3.14159265, lat = aPlace.y * 1.57079633;
  vec3 n = vec3(cos(lat) * sin(lng), sin(lat), cos(lat) * cos(lng));
  vec3 east = vec3(cos(lng), 0, -sin(lng));
  vec3 north = cross(n, east);
  int corner = gl_VertexID % 3;
  float angle = float(gl_VertexID / 3 + (corner == 2 ? 1 : 0)) * 1.04719755;
  vec2 at = corner == 0 ? vec2(0) : vec2(cos(angle), sin(angle)) * uDot;
  vec3 p = uSpin * (n * 1.003 + east * at.x + north * at.y);
  vec3 up = uSpin * n;
  float light = clamp(dot(up, LIGHT) * 0.75 + 0.35, 0.0, 1.0);
  // Land on the far side of the light turns into warm windows.
  vec3 lit = mix(vec3(0.70, 0.48, 0.22) * 0.75, aTint.rgb, smoothstep(0.02, 0.34, light));
  vTint = vec4(lit * (0.5 + 0.62 * light), aTint.a);
  vEdge = smoothstep(1.0 / D - 0.01, 1.0 / D + 0.1, up.z);
  gl_Position = up.z < 1.0 / D - 0.02 ? vec4(2, 2, 2, 1) : toClip(project(p));
}`;

const dotFragment = `#version 300 es
precision highp float;
in vec4 vTint;
in float vEdge;
uniform float uFade;
out vec4 color;
void main() { float a = vTint.a * vEdge * uFade; color = vec4(vTint.rgb * a, a); }`;

const routeVertex = `${common}
layout(location = 0) in vec3 aTo;
layout(location = 1) in vec4 aTint;
layout(location = 2) in float aLift;
uniform vec3 uOrigin;
uniform float uWidth;
out vec3 vPoint;
out vec4 vTint;
out float vT;
out float vSide;
vec3 along(float t) {
  float w = acos(clamp(dot(uOrigin, aTo), -1.0, 1.0));
  vec3 n = (sin((1.0 - t) * w) * uOrigin + sin(t * w) * aTo) / sin(w);
  return uSpin * n * (1.003 + aLift * 4.0 * t * (1.0 - t));
}
void main() {
  float t = float(gl_VertexID >> 1) / 72.0;
  vSide = float(gl_VertexID & 1) * 2.0 - 1.0;
  vPoint = along(t);
  vec2 a = project(vPoint), b = project(along(min(t + 0.01, 1.01)));
  vec2 run = normalize(b - a + 1e-5);
  vT = t;
  vTint = aTint;
  gl_Position = toClip(a + vec2(-run.y, run.x) * vSide * uWidth);
}`;

const routeFragment = `${common}
uniform float uRoutes;
in vec3 vPoint;
in vec4 vTint;
in float vT;
in float vSide;
out vec4 color;
void main() {
  vec3 eye = vec3(0, 0, D);
  vec3 ray = normalize(vPoint - eye);
  float b = dot(eye, ray), h = b * b - D * D + 1.0;
  float hidden = h > 0.0 && -b - sqrt(h) < length(vPoint - eye) - 0.02 ? 0.0 : 1.0;
  float head = fract(uTime * 0.16 + vTint.a) * 1.7;
  float tail = head - vT;
  float comet = tail > 0.0 ? exp(-tail * 5.0) : 0.0;
  float a = (0.16 + comet * 0.95) * (1.0 - vSide * vSide * 0.7) * hidden * uRoutes;
  a *= smoothstep(1.7, 1.25, head) * 0.75 + 0.25;
  color = vec4(vTint.rgb * a, a * 0.7);
}`;

const radians = Math.PI / 180;

function toVector(lat: number, lng: number) {
  const a = lat * radians;
  const b = lng * radians;
  return [
    Math.cos(a) * Math.sin(b),
    Math.sin(a),
    Math.cos(a) * Math.cos(b),
  ] as const;
}

function toRgb(hex: string) {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function buildProgram(
  gl: WebGL2RenderingContext,
  vertex: string,
  fragment: string,
) {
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
  gl.linkProgram(program);
  return program;
}

/** Resolves when the driver has finished, without blocking the page. */
function whenLinked(gl: WebGL2RenderingContext, programs: WebGLProgram[]) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  return new Promise<boolean>((resolve) => {
    const check = () => {
      if (gl.isContextLost()) return resolve(false);
      const pending =
        parallel &&
        programs.some(
          (item) =>
            !gl.getProgramParameter(item, parallel.COMPLETION_STATUS_KHR),
        );
      if (pending) requestAnimationFrame(check);
      else
        resolve(
          programs.every((item) =>
            gl.getProgramParameter(item, gl.LINK_STATUS),
          ),
        );
    };
    check();
  });
}

export async function createPlanet(
  canvas: HTMLCanvasElement,
  land: Int16Array,
  origin: { readonly lat: number; readonly lng: number },
  cities: readonly PlanetCity[],
) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const body = buildProgram(gl, bodyVertex, bodyFragment);
  const dots = buildProgram(gl, dotVertex, dotFragment);
  const routes = buildProgram(gl, routeVertex, routeFragment);
  if (!(await whenLinked(gl, [body, dots, routes]))) return null;

  const uniforms = new Map<WebGLProgram, Map<string, WebGLUniformLocation>>();
  for (const program of [body, dots, routes]) {
    const found = new Map<string, WebGLUniformLocation>();
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
    for (let index = 0; index < count; index += 1) {
      const name = gl.getActiveUniform(program, index)?.name ?? "";
      const location = gl.getUniformLocation(program, name);
      if (location) found.set(name, location);
    }
    uniforms.set(program, found);
  }
  const at = (program: WebGLProgram, name: string) =>
    uniforms.get(program)?.get(name) ?? null;

  function attribute(
    index: number,
    data: ArrayBufferView<ArrayBuffer>,
    size: number,
    type: number,
    normalized = false,
  ) {
    if (!gl) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, type, normalized, 0, 0);
    gl.vertexAttribDivisor(index, 1);
  }

  const empty = gl.createVertexArray();
  const landArray = gl.createVertexArray();
  gl.bindVertexArray(landArray);
  attribute(0, land as Int16Array<ArrayBuffer>, 2, gl.SHORT, true);
  gl.vertexAttrib4f(1, 0.537, 0.722, 0.616, 1);

  const places = [...cities, { ...origin, altitude: 0, color: "#ffcd86" }];
  const cityArray = gl.createVertexArray();
  gl.bindVertexArray(cityArray);
  attribute(
    0,
    new Float32Array(places.flatMap(({ lat, lng }) => [lng / 180, lat / 90])),
    2,
    gl.FLOAT,
  );
  attribute(
    1,
    new Float32Array(places.flatMap(({ color }) => [...toRgb(color), 1])),
    4,
    gl.FLOAT,
  );

  const routeArray = gl.createVertexArray();
  gl.bindVertexArray(routeArray);
  attribute(
    0,
    new Float32Array(cities.flatMap(({ lat, lng }) => [...toVector(lat, lng)])),
    3,
    gl.FLOAT,
  );
  attribute(
    1,
    new Float32Array(
      cities.flatMap(({ color }, index) => [
        ...toRgb(color),
        (index * 0.618) % 1,
      ]),
    ),
    4,
    gl.FLOAT,
  );
  attribute(
    2,
    new Float32Array(cities.map(({ altitude }) => altitude)),
    1,
    gl.FLOAT,
  );

  const start = toVector(origin.lat, origin.lng);
  const spin = new Float32Array(9);
  let width = 0;
  let height = 0;
  let ratio = 1;

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return {
    resize(nextWidth: number, nextHeight: number, maxRatio: number) {
      width = nextWidth;
      height = nextHeight;
      ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    render(view: PlanetView) {
      if (gl.isContextLost()) return;
      gl.clear(gl.COLOR_BUFFER_BIT);
      const a = -view.lng * radians;
      const b = view.lat * radians;
      const [ca, sa, cb, sb] = [
        Math.cos(a),
        Math.sin(a),
        Math.cos(b),
        Math.sin(b),
      ];
      spin.set([ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]);

      for (const program of [body, dots, routes]) {
        gl.useProgram(program);
        gl.uniform2f(at(program, "uSize"), width, height);
        gl.uniform3f(at(program, "uBody"), view.x, view.y, view.radius);
        gl.uniformMatrix3fv(at(program, "uSpin"), false, spin);
        gl.uniform1f(at(program, "uTime"), view.time);
        gl.uniform1f(at(program, "uRoutes"), view.routes);
        gl.uniform3f(at(program, "uOrigin"), ...start);
      }

      gl.useProgram(body);
      gl.uniform1f(at(body, "uSolid"), view.solid);
      gl.bindVertexArray(empty);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (view.solid >= 1) return;

      gl.useProgram(dots);
      gl.uniform1f(at(dots, "uFade"), 1 - view.solid);
      gl.uniform1f(at(dots, "uDot"), 0.0074);
      gl.bindVertexArray(landArray);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, land.length / 2);
      if (view.routes <= 0) return;

      gl.uniform1f(at(dots, "uFade"), view.routes);
      gl.uniform1f(at(dots, "uDot"), 0.016);
      gl.bindVertexArray(cityArray);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, places.length);
      gl.useProgram(routes);
      gl.uniform1f(at(routes, "uWidth"), 1.1);
      gl.bindVertexArray(routeArray);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 146, cities.length);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
