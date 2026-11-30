/** 외부 이미지 없이 캔버스로 만드는 절차적 텍스처 (아스팔트·페인트·나무·고무 등). 브라우저에서만 호출한다. */
import * as THREE from "three";

export function rng(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export type Noise = (x: number, y: number, period: number) => number;
/** 주기적(타일링) 값 노이즈. period 는 캔버스 크기 ÷ 나눗수와 정확히 맞아야 이음새가 생기지 않는다 */
export function makeNoise(seed: number): Noise {
  const R = rng(seed), N = 256, perm = new Float32Array(N * N);
  for (let i = 0; i < perm.length; i++) perm[i] = R();
  const at = (x: number, y: number, p: number) => perm[(((y % p) + p) % p) * N + (((x % p) + p) % p)];
  return (x, y, period) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi, period), b = at(xi + 1, yi, period), c = at(xi, yi + 1, period), d = at(xi + 1, yi + 1, period);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
export function fbm(noise: Noise, x: number, y: number, period: number, oct = 5) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) { s += a * noise(x * f, y * f, period * f); n += a; a *= 0.5; f *= 2; }
  return s / n;
}
export function canvasOf(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
export function paintPixels(w: number, h: number, fn: (x: number, y: number) => number[]) {
  const c = canvasOf(w, h), ctx = c.getContext("2d")!, img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x, y), i = (y * w + x) * 4; img.data[i] = v[0]; img.data[i + 1] = v[1]; img.data[i + 2] = v[2]; img.data[i + 3] = v[3] ?? 255; }
  ctx.putImageData(img, 0, 0); return c;
}
export function normalFromHeight(hc: HTMLCanvasElement, strength = 2) {
  const w = hc.width, h = hc.height, src = hc.getContext("2d")!.getImageData(0, 0, w, h).data, out = canvasOf(w, h), ctx = out.getContext("2d")!, img = ctx.createImageData(w, h);
  const H = (x: number, y: number) => src[((((y + h) % h) * w + ((x + w) % w)) * 4)] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength, len = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    img.data[i] = (-dx / len * 0.5 + 0.5) * 255; img.data[i + 1] = (dy / len * 0.5 + 0.5) * 255; img.data[i + 2] = (1 / len * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0); return out;
}
export function makeTexFactory(renderer: THREE.WebGLRenderer) {
  return (c: HTMLCanvasElement, { srgb = true, repeat = [1, 1] as [number, number], aniso = 8 } = {}) => {
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]);
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = Math.min(aniso, renderer.capabilities.getMaxAnisotropy()); return t;
  };
}

/** 장면에서 쓰는 재질 묶음 */
export function makeMaterials(renderer: THREE.WebGLRenderer) {
  const tex = makeTexFactory(renderer);
  const nA = makeNoise(11), nB = makeNoise(23), Rg = rng(5);
  // 아스팔트
  const ASP = 512, grit = new Float32Array(ASP * ASP);
  for (let i = 0; i < grit.length; i++) { const r = Rg(); grit[i] = r > 0.985 ? 1 : r < 0.02 ? -1 : 0; }
  const asphaltH = paintPixels(ASP, ASP, (x, y) => { const g = grit[y * ASP + x], n = fbm(nA, x / 16, y / 16, ASP / 16, 4); const v = 120 + n * 70 + g * 60; return [v, v, v]; });
  const asphaltC = paintPixels(ASP, ASP, (x, y) => { const g = grit[y * ASP + x], n = fbm(nA, x / 16, y / 16, ASP / 16, 4), st = fbm(nB, x / 64, y / 64, ASP / 64, 4); const base = 58 + n * 22 + g * 26 - (st > 0.62 ? (st - 0.62) * 90 : 0); return [base * 0.98, base, base * 1.03]; });
  const asphaltR = paintPixels(ASP, ASP, (x, y) => { const st = fbm(nB, x / 64, y / 64, ASP / 64, 4), g = grit[y * ASP + x]; const r = 225 - (st > 0.62 ? (st - 0.62) * 260 : 0) - (g > 0 ? 50 : 0); return [0, r, 0]; });
  // 차선 페인트 (닳은 가장자리)
  const paintA = paintPixels(256, 64, (x, y) => { const n = fbm(nA, x / 8, y / 8, 32, 4), edge = Math.min(y, 63 - y) / 10, chip = fbm(nB, x / 4, y / 4, 64, 3); const a = Math.min(1, edge * 1.4) * (n * 0.6 + 0.62) - (chip > 0.72 ? 0.6 : 0); const v = a > 0.42 ? 255 : 0; return [v, v, v]; });
  const paintC = paintPixels(256, 64, (x, y) => { const n = fbm(nB, x / 8, y / 8, 32, 4); const v = 226 + n * 26; return [v, v - 2, v - 8]; });
  // 도장 때·거칠기
  const grimeC = paintPixels(256, 256, (x, y) => { const n = fbm(nA, x / 16, y / 16, 16, 5), sp = fbm(nB, x / 4, y / 4, 64, 2); const v = 238 + n * 17 - (sp > 0.8 ? 18 : 0); return [v, v, v]; });
  const grimeR = paintPixels(256, 256, (x, y) => { const n = fbm(nB, x / 16, y / 16, 16, 5), s = fbm(nA, x / 4, y / 4, 64, 2); const r = 120 + n * 90 + (s > 0.7 ? 40 : 0); return [0, r, 0]; });
  const grimeMap = tex(grimeC, { repeat: [3, 3] }), grimeRough = tex(grimeR, { srgb: false, repeat: [3, 3] });
  const checker = paintPixels(128, 128, (x, y) => { const cx = (x % 32) - 16, cy = (y % 32) - 16, o = ((Math.floor(x / 32) + Math.floor(y / 32)) % 2) ? 1 : -1, d = Math.abs(cx * 0.7 + o * cy * 0.7); const v = d < 2.2 && Math.abs(cx * 0.7 - o * cy * 0.7) < 8 ? 230 : 90; return [v, v, v]; });
  const treadH = paintPixels(128, 512, (x, y) => { const lug = ((y + Math.abs(x - 64) * 0.9) % 64) < 26 && Math.abs(x - 64) > 6 && Math.abs(x - 64) < 60; const n = fbm(nA, x / 8, y / 8, 16, 3); const v = (lug ? 200 : 40) + n * 30; return [v, v, v]; });
  const woodC = paintPixels(512, 128, (x, y) => { const g = Math.sin((y + fbm(nA, x / 32, y / 6, 16, 4) * 26) * 0.55) * 0.5 + 0.5, n = fbm(nB, x / 8, y / 3, 64, 4), k = Math.max(0, 1 - Math.hypot((x % 170) - 90, (y % 128) - 60) / 9); return [178 + g * 22 + n * 25 - k * 70, 132 + g * 18 + n * 20 - k * 60, 84 + g * 12 + n * 12 - k * 40]; });
  const woodH = paintPixels(512, 128, (x, y) => { const g = Math.sin((y + fbm(nA, x / 32, y / 6, 16, 4) * 26) * 0.55) * 0.5 + 0.5; const v = 110 + g * 60; return [v, v, v]; });
  const boxC = canvasOf(512, 512);
  { const g = boxC.getContext("2d")!; g.fillStyle = "#b88a55"; g.fillRect(0, 0, 512, 512); const R = rng(9); for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${90 + R() * 60},${60 + R() * 40},30,${R() * 0.08})`; g.fillRect(R() * 512, R() * 512, 2 + R() * 6, 1); }
    g.fillStyle = "#d9c59a"; g.fillRect(0, 226, 512, 60); g.fillStyle = "rgba(60,40,20,0.85)"; g.font = "bold 40px sans-serif"; g.textAlign = "center"; g.fillText("화물 30kg", 256, 140); g.font = "bold 28px sans-serif"; g.fillText("취급 주의 ↑", 256, 380); }
  const drumC = paintPixels(512, 256, (x, y) => { const n = fbm(nA, x / 16, y / 16, 32, 4), sc = fbm(nB, x / 2, y / 32, 256, 2), rust = Math.max(0, (y - 190) / 66) * fbm(nB, x / 8, y / 8, 64, 4); let r = 30 + n * 16, g = 74 + n * 22, b = 140 + n * 30; if (sc > 0.9) { r += 55; g += 50; b += 40; } r += rust * 120; g += rust * 40; b -= rust * 70; return [r, g, b]; });
  const fenceA = paintPixels(256, 256, (x, y) => { const u = (x + y) % 32, v = (x - y + 256) % 32; const wire = u < 2 || v < 2; return wire ? [255, 255, 255] : [0, 0, 0]; });
  const panelC = paintPixels(256, 256, (x, y) => { const rib = Math.sin(x / 256 * Math.PI * 2 * 22) * 0.5 + 0.5, n = fbm(nA, x / 32, y / 32, 8, 3); const v = 196 + rib * 30 + n * 20; return [v - 8, v, v + 6]; });
  const windowsC = canvasOf(256, 128);
  { const g = windowsC.getContext("2d")!; g.fillStyle = "#c9ccd1"; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 8; i++) { g.fillStyle = "#2c3642"; g.fillRect(12 + i * 30, 40, 22, 30); } }

  const rubber = new THREE.MeshStandardMaterial({ color: 0x18191a, roughness: 0.92, metalness: 0, normalMap: tex(normalFromHeight(treadH, 5), { srgb: false, repeat: [1, 6] }) });
  rubber.normalScale.set(1.4, 1.4);
  const woodNormal = tex(normalFromHeight(woodH, 1.6), { srgb: false });
  const fenceAlpha = tex(fenceA, { srgb: false, repeat: [24, 1] });
  const M = {
    asphaltMap: tex(asphaltC), asphaltRough: tex(asphaltR, { srgb: false }), asphaltNormal: tex(normalFromHeight(asphaltH, 3), { srgb: false }),
    paintAlpha: tex(paintA, { srgb: false }), paintColor: tex(paintC),
    paint: new THREE.MeshPhysicalMaterial({ color: 0xf2ad00, map: grimeMap, roughness: 0.42, roughnessMap: grimeRough, metalness: 0.1, clearcoat: 0.55, clearcoatRoughness: 0.28 }),
    paintDark: new THREE.MeshPhysicalMaterial({ color: 0xc78f00, map: grimeMap, roughness: 0.5, metalness: 0.1, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
    powder: new THREE.MeshStandardMaterial({ color: 0x1c1e21, map: grimeMap, roughness: 0.62, metalness: 0.35 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x45494e, map: grimeMap, roughness: 0.48, roughnessMap: grimeRough, metalness: 0.85 }),
    forged: new THREE.MeshStandardMaterial({ color: 0x2f3134, map: grimeMap, roughness: 0.4, roughnessMap: grimeRough, metalness: 0.9 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf0f2f4, roughness: 0.08, metalness: 1 }),
    vinyl: new THREE.MeshPhysicalMaterial({ color: 0x151515, roughness: 0.55, metalness: 0, sheen: 0.4, sheenRoughness: 0.6, sheenColor: new THREE.Color(0x444444) }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x111418, roughness: 0.04, metalness: 0.9 }),
    lens: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 1.6, roughness: 0.2 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1a1a, emissiveIntensity: 0.5, roughness: 0.3 }),
    amber: new THREE.MeshStandardMaterial({ color: 0x5a3000, emissive: 0xff9a00, emissiveIntensity: 0, roughness: 0.3 }),
    reverse: new THREE.MeshStandardMaterial({ color: 0x444444, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.3 }),
    display: new THREE.MeshStandardMaterial({ color: 0x0b1a10, emissive: 0x2f8f5a, emissiveIntensity: 0.35, roughness: 0.2 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x3a3d41, roughness: 0.5, metalness: 0.85, normalMap: tex(normalFromHeight(checker, 4), { srgb: false, repeat: [3, 3] }) }),
    rubber,
    wood: new THREE.MeshStandardMaterial({ map: tex(woodC), normalMap: woodNormal, roughness: 0.86, metalness: 0 }),
    woodOld: new THREE.MeshStandardMaterial({ color: 0x9a8a78, map: tex(woodC), normalMap: woodNormal, roughness: 0.92, metalness: 0 }),
    cardboard: new THREE.MeshStandardMaterial({ map: tex(boxC), roughness: 0.9, metalness: 0 }),
    drum: new THREE.MeshStandardMaterial({ map: tex(drumC), roughness: 0.42, roughnessMap: grimeRough, metalness: 0.55 }),
    cone: new THREE.MeshStandardMaterial({ color: 0xff5a14, roughness: 0.55 }),
    reflect: new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.25, metalness: 0.2 }),
    galv: new THREE.MeshStandardMaterial({ color: 0xa4aab0, roughness: 0.45, metalness: 0.9 }),
    fence: new THREE.MeshStandardMaterial({ color: 0x9aa1a7, alphaMap: fenceAlpha, alphaTest: 0.5, metalness: 0.8, roughness: 0.4, side: THREE.DoubleSide }),
    panel: new THREE.MeshStandardMaterial({ map: tex(panelC, { repeat: [3, 1] }), roughness: 0.55, metalness: 0.5 }),
    office: new THREE.MeshStandardMaterial({ map: tex(windowsC), roughness: 0.6, metalness: 0.3 }),
    leaf: [0x3b5528, 0x46602f, 0x2f4a24, 0x52683a].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 })),
    bark: new THREE.MeshStandardMaterial({ color: 0x4a3828, roughness: 0.95 }),
    fault: new THREE.MeshStandardMaterial({ color: 0xef5350, emissive: 0x5a0b0b, transparent: true, opacity: 0.7 }),
  };
  return M;
}
export type Materials = ReturnType<typeof makeMaterials>;
