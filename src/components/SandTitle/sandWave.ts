/** Draws the moving sand of the home headline with WebGL. */

/** How far the canvas reaches past the headline, as in SandTitle.module.css. */
const BLEED = 96;

const vertex = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`;

const fragment = `
precision highp float;

uniform sampler2D letters;
uniform vec2 size;      // canvas, in CSS pixels
uniform float ratio;    // device pixels per CSS pixel
uniform float fontSize;
uniform float time;     // seconds
uniform vec3 tint;      // the headline colour, read from the page

const float PI = 3.14159265;

// A random number per cell that keeps its precision and shows no grid.
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// The wind blows to the right and a little down.
const float BLEED = ${BLEED}.0;
const vec2 WIND = vec2(0.8, 0.6);

float ink(vec2 p) {
  return texture2D(letters, p / size).a;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  vec2 across = vec2(-WIND.y, WIND.x);

  // Gusts: soft patches at random places that travel slowly with the wind.
  vec2 q = p / fontSize;
  float gust = 0.65 * noise(q * 0.85 - WIND * time * 0.16)
             + 0.35 * noise(q * 2.1 - WIND * time * 0.31 + 19.0);
  float blown = smoothstep(0.32, 0.68, gust);

  // Gusts keep to the edges of the headline; its middle stays calm and readable.
  vec2 fromMiddle = (p - size * 0.5) / (size * 0.5 - BLEED);
  blown *= mix(0.08, 1.0, smoothstep(0.45, 1.05, length(fromMiddle)));

  // The finest grain there is, one device pixel, carried along by the wind.
  // Wrapped, so the numbers stay small however long the page is open.
  vec2 cell = mod(floor(p * ratio - WIND * time * 14.0 * ratio), 1024.0);

  // Sand lifted off the letters: look upwind for where each grain came from.
  float trail = fontSize * (0.03 + 0.57 * blown);
  float spread = fontSize * (0.008 + 0.12 * blown);
  float dust = 0.0;
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float n = float(i);
    float far = (n + hash(cell + 3.0 + n)) / 32.0;
    float radius = spread * sqrt(hash(cell + 41.0 + n)) * (0.5 + far);
    float angle = 6.28318 * hash(cell + 83.0 + n);
    vec2 from = p - WIND * far * far * trail + vec2(cos(angle), sin(angle)) * radius
              + across * (noise(q * 3.0 + n * 0.1) - 0.5) * trail * 0.18;
    float weight = 1.0 - 0.75 * far;
    dust += ink(from) * weight;
    total += weight;
  }
  dust /= total;

  float crisp = ink(p);

  // The heart of each stroke holds, so the words can always be read.
  float inner = fontSize * 0.03;
  float core = min(crisp, min(min(ink(p + vec2(inner, 0.0)), ink(p - vec2(inner, 0.0))),
                              min(ink(p + vec2(0.0, inner)), ink(p - vec2(0.0, inner)))));

  // Loose sand is stippled grain by grain; a still letter stays smooth.
  float density = clamp(dust * 1.55, 0.0, 1.0);
  // Where there is no sand to speak of, there are no grains at all.
  float stipple = mix(density, step(hash(cell), density), 0.65) * smoothstep(0.015, 0.07, density);
  float body = crisp * (1.0 - blown * (0.4 + 0.3 * hash(cell + 11.0)));
  float alpha = max(body, stipple * smoothstep(0.0, 0.25, blown));
  alpha = max(alpha, core * (1.0 - 0.22 * blown));

  gl_FragColor = vec4(tint * alpha, alpha);
}
`;

/** Paints the headline, character by character, exactly where the page laid it out. */
function paintLetters(title: HTMLElement, text: HTMLElement, ratio: number) {
  const box = title.getBoundingClientRect();
  const width = box.width + BLEED * 2;
  const height = box.height + BLEED * 2;
  const page = document.createElement("canvas");
  page.width = Math.round(width * ratio);
  page.height = Math.round(height * ratio);
  const ink = page.getContext("2d");
  if (!ink) return null;

  const style = getComputedStyle(title);
  ink.scale(ratio, ratio);
  ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ink.fillStyle = "rgb(255 255 255)"; // only the shape is used; the colour comes from `tint`
  const ascent = ink.measureText("H").fontBoundingBoxAscent;

  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const value = node.textContent ?? "";
    for (let index = 0; index < value.length; index += 1) {
      if (!value[index].trim()) continue;
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const spot = range.getBoundingClientRect();
      ink.fillText(value[index], spot.left - box.left + BLEED, spot.top - box.top + BLEED + ascent);
    }
  }

  return { page, width, height, fontSize: parseFloat(style.fontSize) };
}

/** Starts the effect and returns the function that stops it. */
export function startSand(
  title: HTMLElement,
  text: HTMLElement,
  canvas: HTMLCanvasElement,
  tint: [number, number, number],
) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const time = uniform("time");
  gl.uniform3f(uniform("tint"), ...tint);

  let frame = 0;
  let visible = true;
  let stopped = false;
  let ready = false;

  const draw = (now: number) => {
    gl.uniform1f(time, now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = visible ? requestAnimationFrame(draw) : 0;
  };

  const build = () => {
    if (stopped) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const art = paintLetters(title, text, ratio);
    if (!art) return;
    canvas.width = art.page.width;
    canvas.height = art.page.height;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art.page);
    gl.uniform2f(uniform("size"), art.width, art.height);
    gl.uniform1f(uniform("ratio"), ratio);
    gl.uniform1f(uniform("fontSize"), art.fontSize);
    title.setAttribute("data-live", "");
    ready = true;
    cancelAnimationFrame(frame);
    draw(performance.now());
  };

  // Redraw the letters when the headline changes size, and rest when it is off screen.
  const resize = new ResizeObserver(build);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && ready && !frame) frame = requestAnimationFrame(draw);
  });
  const lost = () => {
    stopped = true;
    cancelAnimationFrame(frame);
    title.removeAttribute("data-live");
  };
  canvas.addEventListener("webglcontextlost", lost);

  document.fonts.ready.then(() => {
    if (stopped) return;
    resize.observe(title);
    sight.observe(title);
  });

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    resize.disconnect();
    sight.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    title.removeAttribute("data-live");
  };
}
