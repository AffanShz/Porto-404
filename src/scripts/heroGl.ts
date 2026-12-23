/* ==========================================================================
   heroGl.ts - WebGL2 renderers for the INDEX stage: the ray-marched phone and
   the dithered ground. Both print ordered-dither RGB dots on transparency.
   Without WebGL2 the factories return null and the stage stays black.
   ========================================================================== */

export interface PhoneView {
  yaw: number;
  pitch: number;
  roll: number;
  lift: number;
}

export interface PhoneRenderer {
  resize(width: number, height: number): void;
  draw(view: PhoneView): void;
}

export interface TerrainRenderer {
  resize(width: number, height: number): void;
  draw(shiftX: number, shiftY: number): void;
}

const PHONE_CELL = 3;
const TERRAIN_CELL = 4;
const PHONE_HALF_HEIGHT = 0.74;

const VERT = `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`;

const COMMON = `#version 300 es
precision highp float;
precision highp int;
out vec4 o_col;

const float BAYER[16] = float[16](
  0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0,
  3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
float bayer(ivec2 g) { return BAYER[(g.x & 3) + ((g.y & 3) << 2)] / 16.0; }

float lattice(ivec2 p) {
  uint h = uint(p.x) * 1619u + uint(p.y) * 31337u + 1013u;
  h = (h ^ (h >> 15)) * 0x2c1b3c6du;
  h = (h ^ (h >> 12)) * 0x297a2d39u;
  h ^= h >> 15;
  return float(h) / 4294967296.0;
}
`;

// One fragment per dither cell; PHONE_DOTS then prints each cell as a dot.
const PHONE_SCENE = `${COMMON}
uniform vec2 u_size;  // canvas size in CSS px
uniform float u_unit; // px per object unit
uniform float u_lift;
uniform mat3 u_toObj; // view -> object rotation

const vec3 B = vec3(0.36, 0.74, 0.042);
const float RC = 0.1;
const float RE = 0.03;

float box2(vec2 q) { return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }

float sdPhone(vec3 p) {
  float d2 = box2(abs(p.xy) - B.xy + RC) - RC;
  float d = box2(vec2(d2 + RE, abs(p.z) - B.z + RE)) - RE;
  // Camera bump on the back, top-left.
  float c2 = box2(abs(p.xy - vec2(-0.19, 0.56)) - 0.05) - 0.05;
  return min(d, box2(vec2(c2, abs(p.z + B.z + 0.012) - 0.016)));
}

// Screen content in screen uv (0..1, origin top-left): a small app UI.
float screenInk(float u, float v) {
  if (v < 0.035) return u > 0.42 && u < 0.58 ? 0.02 : 0.25;                     // status bar
  if (v < 0.13) return u > 0.08 && u < 0.6 && v > 0.07 && v < 0.1 ? 0.95 : 0.12; // title
  if (v > 0.16 && v < 0.42) return u > 0.06 && u < 0.94 ? (v > 0.36 ? 0.6 : 0.85) : 0.1; // card
  for (int i = 0; i < 4; i++) {
    float top = 0.47 + float(i) * 0.1;
    if (v > top && v < top + 0.075) {
      if (u > 0.06 && u < 0.18) return 0.7;                      // avatar
      if (u > 0.22 && u < 0.8 && v < top + 0.03) return 0.75;    // line
      if (u > 0.22 && u < 0.6 && v > top + 0.045) return 0.35;   // sub line
      return 0.1;
    }
  }
  if (v > 0.9) return u > 0.1 && u < 0.9 && v > 0.93 && v < 0.95 ? 0.5 : 0.14; // nav
  return 0.08;
}

void main() {
  o_col = vec4(0.0);
  ivec2 g = ivec2(gl_FragCoord.xy); // row 0 is the top of the picture
  vec2 p = (vec2(g) * ${PHONE_CELL}.0 + 1.5 - u_size * 0.5) / u_unit;
  p.y = -p.y - u_lift;
  if (dot(p, p) > 0.72) return; // bounding circle

  vec3 ro = u_toObj * vec3(p, 1.2);
  vec3 rd = u_toObj * vec3(0.0, 0.0, -1.0);
  float t = 0.0;
  bool hit = false;
  for (int s = 0; s < 48; s++) {
    float d = sdPhone(ro + rd * t);
    if (d < 0.0015) { hit = true; break; }
    t += d;
    if (t > 2.4) break;
  }
  if (!hit) return;

  vec3 h = ro + rd * t;
  vec2 e = vec2(0.002, 0.0);
  vec3 n = normalize(vec3(
    sdPhone(h + e.xyy) - sdPhone(h - e.xyy),
    sdPhone(h + e.yxy) - sdPhone(h - e.yxy),
    sdPhone(h + e.yyx) - sdPhone(h - e.yyx)));
  vec3 wn = n * u_toObj; // rotation, so the transpose is the inverse
  float diff = max(0.0, dot(wn, normalize(vec3(-0.45, 0.55, 0.7))));
  float rim = pow(1.0 - clamp(wn.z, 0.0, 1.0), 3.0);
  float v = 0.1 + diff * 0.62 + rim * 0.35;

  // Front glass: the screen shows the app UI; the bezel stays dark.
  if (n.z > 0.9 && h.z > 0.0) {
    float su = (h.x + B.x - 0.03) / (2.0 * B.x - 0.06);
    float sv = (B.y - 0.035 - h.y) / (2.0 * B.y - 0.07);
    if (su > 0.0 && su < 1.0 && sv > 0.0 && sv < 1.0) {
      float glare = max(0.0, 1.0 - abs(su - sv * 0.6 - 0.25) * 5.0) * 0.25;
      v = screenInk(su, sv) * 0.9 + diff * 0.12 + glare;
    } else {
      v *= 0.35;
    }
  }
  if (v <= bayer(g) * 0.95 + 0.03) return;

  // RGB phosphor dot: each cell leans to one channel, like a dithered scan.
  int ch = int(lattice(g) * 3.0);
  float base = (90.0 + min(1.0, v) * 165.0) / 255.0;
  o_col = vec4(base * vec3(ch == 0 ? 1.0 : 0.62, ch == 1 ? 1.0 : 0.66, ch == 2 ? 1.0 : 0.7), 1.0);
}`;

const PHONE_DOTS = `${COMMON}
uniform highp sampler2D u_cells;
uniform int u_height;
void main() {
  ivec2 p = ivec2(int(gl_FragCoord.x), u_height - 1 - int(gl_FragCoord.y));
  ivec2 cell = p / ${PHONE_CELL};
  ivec2 sub = p - cell * ${PHONE_CELL};
  o_col = sub.x < 2 && sub.y < 2 ? texelFetch(u_cells, cell, 0) : vec4(0.0);
}`;

const TERRAIN = `${COMMON}
uniform ivec2 u_grid;
uniform vec2 u_shift;

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 s = f * f * (3.0 - 2.0 * f);
  ivec2 c = ivec2(i);
  return mix(
    mix(lattice(c), lattice(c + ivec2(1, 0)), s.x),
    mix(lattice(c + ivec2(0, 1)), lattice(c + ivec2(1, 1)), s.x), s.y);
}

void main() {
  o_col = vec4(0.0);
  ivec2 p = ivec2(int(gl_FragCoord.x), u_grid.y * 2 - 1 - int(gl_FragCoord.y));
  if ((p.x & 1) == 1 || (p.y & 1) == 1) return;
  ivec2 g = p / 2;
  int y0 = int(floor(float(u_grid.y) * 0.38));
  if (g.y < y0) return;

  float fy = float(g.y - y0) / float(u_grid.y - y0);
  float fall = fy * fy * (3.0 - 2.0 * fy);
  vec2 q = vec2(g);
  float n =
    0.65 * vnoise((q + u_shift) * vec2(0.028, 0.06)) +
    0.35 * vnoise((q + u_shift * vec2(-0.6, 1.0)) * vec2(0.07, 0.13));
  float ridge = n - (1.0 - fall) * 0.55;
  if (ridge <= 0.18) return;
  float level = min(1.0, (ridge - 0.18) * 1.5);
  if (level <= bayer(g)) return;

  int ch = (g.x * 7 + g.y * 13) % 3;
  float lift = 30.0 + level * 34.0;
  o_col = vec4(vec3(
    ch == 0 ? lift + 18.0 : 22.0,
    ch == 1 ? lift : 20.0,
    ch == 2 ? lift + 10.0 : 24.0) / 255.0, 1.0);
}`;

function getGl(canvas: HTMLCanvasElement) {
  return canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false });
}

function program(gl: WebGL2RenderingContext, frag: string) {
  const prog = gl.createProgram();
  if (!prog) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as const) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, 'a_pos');
  gl.linkProgram(prog);
  return gl.getProgramParameter(prog, gl.LINK_STATUS) ? prog : null;
}

function bindQuad(gl: WebGL2RenderingContext) {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}

export function createPhone(canvas: HTMLCanvasElement): PhoneRenderer | null {
  const gl = getGl(canvas);
  if (!gl) return null;
  const scene = program(gl, PHONE_SCENE);
  const dots = program(gl, PHONE_DOTS);
  if (!scene || !dots) return null;
  bindQuad(gl);

  const cells = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, cells);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fbo = gl.createFramebuffer();

  const uSize = gl.getUniformLocation(scene, 'u_size');
  const uUnit = gl.getUniformLocation(scene, 'u_unit');
  const uLift = gl.getUniformLocation(scene, 'u_lift');
  const uToObj = gl.getUniformLocation(scene, 'u_toObj');
  const uHeight = gl.getUniformLocation(dots, 'u_height');
  let cols = 0;
  let rows = 0;

  return {
    resize(width, height) {
      cols = Math.ceil(width / PHONE_CELL);
      rows = Math.ceil(height / PHONE_CELL);
      canvas.width = cols * PHONE_CELL;
      canvas.height = rows * PHONE_CELL;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cells, 0);
      gl.useProgram(scene);
      gl.uniform2f(uSize, width, height);
      gl.uniform1f(uUnit, (height * 0.44) / PHONE_HALF_HEIGHT);
      gl.useProgram(dots);
      gl.uniform1i(uHeight, canvas.height);
    },
    draw({ yaw, pitch, roll, lift }) {
      if (gl.isContextLost()) return;
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const cr = Math.cos(roll), sr = Math.sin(roll);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, cols, rows);
      gl.useProgram(scene);
      gl.uniform1f(uLift, lift);
      // Inverse of Rz(roll) * Rx(pitch) * Ry(yaw), column-major.
      gl.uniformMatrix3fv(uToObj, false, [
        cy * cr - sy * sp * sr, -cp * sr, sy * cr + cy * sp * sr,
        cy * sr + sy * sp * cr, cp * cr, sy * sr - cy * sp * cr,
        -sy * cp, sp, cy * cp
      ]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(dots);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };
}

export function createTerrain(canvas: HTMLCanvasElement): TerrainRenderer | null {
  const gl = getGl(canvas);
  if (!gl) return null;
  const prog = program(gl, TERRAIN);
  if (!prog) return null;
  bindQuad(gl);
  gl.useProgram(prog);
  const uGrid = gl.getUniformLocation(prog, 'u_grid');
  const uShift = gl.getUniformLocation(prog, 'u_shift');

  return {
    resize(width, height) {
      const cols = Math.ceil(width / TERRAIN_CELL);
      const rows = Math.ceil(height / TERRAIN_CELL);
      canvas.width = cols * 2;
      canvas.height = rows * 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2i(uGrid, cols, rows);
    },
    draw(shiftX, shiftY) {
      if (gl.isContextLost()) return;
      gl.uniform2f(uShift, shiftX, shiftY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };
}
