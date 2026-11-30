/**
 * 지게차 코스 3D 장면 (PC 전용). 엔진(lib/practical) 상태를 읽어 그리기만 한다.
 * 하늘 환경광 + 물리 기반 재질 + 절차적 텍스처 + ACES 톤 매핑, 고화질에서는 GTAO 주변광 차폐.
 */
import * as THREE from "three";
import { Sky } from "three/examples/jsm/objects/Sky.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import {
  COURSE as C, DRUM, PALLET, REVERSE_LINE_HALF, REVERSE_LINE_Y, ROUTE_FORWARD, ROUTE_REVERSE, STD_PALLET, VEHICLE as V, courseOutline, type Vec,
} from "@/lib/practical/forklift-course";
import { carriedPose, type SimState } from "@/lib/practical/forklift-sim";
import { makeMaterials, rng, type Materials } from "./textures";

export type CameraMode = "cab" | "chase" | "side" | "top";
export type Quality = "high" | "standard";
export type FrameExtras = { wheelDeg: number; lift: number; tilt: number; showPath: boolean; showGuides: boolean; lever: -1 | 0 | 1 };

const W = (x: number, y: number, h = 0) => new THREE.Vector3(x, h, -y);
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const SUN_ELEV = 41, SUN_AZ = 215;

export function createForkliftScene(canvas: HTMLCanvasElement, initialQuality: Quality) {
  let quality = initialQuality;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(quality === "high" ? 2 : 1.5, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.62;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 900);

  // 하늘·환경광
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - SUN_ELEV), THREE.MathUtils.degToRad(SUN_AZ));
  const makeSky = () => { const s = new Sky(); s.scale.setScalar(800); const u = s.material.uniforms; u.turbidity.value = 5.5; u.rayleigh.value = 1.4; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82; u.sunPosition.value.copy(sunDir); return s; };
  const sky = makeSky(); scene.add(sky);
  {
    const pmrem = new THREE.PMREMGenerator(renderer), envScene = new THREE.Scene();
    envScene.add(makeSky());
    const g = new THREE.Mesh(new THREE.CircleGeometry(400, 32), new THREE.MeshBasicMaterial({ color: 0x3a3c40 })); g.rotation.x = -Math.PI / 2; g.position.y = -1; envScene.add(g);
    scene.environment = pmrem.fromScene(envScene, 0.02).texture; pmrem.dispose();
  }
  scene.fog = new THREE.FogExp2(0xbfcad6, 0.0065);
  scene.add(new THREE.HemisphereLight(0xcfdcec, 0x2c2a27, 0.35));
  const sun = new THREE.DirectionalLight(0xfff1df, 3.1);
  sun.castShadow = true; sun.shadow.bias = -0.00025; sun.shadow.normalBias = 0.025;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 120 });
  scene.add(sun, sun.target);

  const M: Materials = makeMaterials(renderer);
  const CX = C.cx, CY = C.unloadLineY / 2;

  // 땅: 타일 반복이 보이지 않게 넓은 얼룩을 셰이더로 덧입힌다
  const TILE = 3.2, rep = 220 / TILE;
  for (const t of [M.asphaltMap, M.asphaltRough, M.asphaltNormal]) t.repeat.set(rep, rep);
  const groundMat = new THREE.MeshStandardMaterial({ map: M.asphaltMap, roughnessMap: M.asphaltRough, normalMap: M.asphaltNormal, roughness: 1, metalness: 0 });
  groundMat.normalScale.set(0.7, 0.7);
  const GLSL = "varying vec3 vWPos;\nfloat h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}\nfloat fbm2(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}";
  groundMat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWPos;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + GLSL).replace("#include <map_fragment>", "#include <map_fragment>\n{ float n = fbm2(vWPos.xz * 0.07); float m = fbm2(vWPos.xz * 0.9 + 13.0); diffuseColor.rgb *= 0.8 + 0.34 * n + 0.1 * (m - 0.5); }");
  };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.set(CX, 0, -CY); ground.receiveShadow = true; scene.add(ground);

  // 차선·후진선
  function ribbon(points: Vec[], width: number, color: number, h = 0.004, opacity = 1, parent: THREE.Object3D = scene) {
    const pos: number[] = [], uv: number[] = [], idx: number[] = []; let run = 0;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
      const nx = (-dy / L) * width / 2, ny = (dx / L) * width / 2, ext = width / 2;
      const ax = a.x - (dx / L) * ext, ay = a.y - (dy / L) * ext, bx = b.x + (dx / L) * ext, by = b.y + (dy / L) * ext;
      const k = pos.length / 3, u0 = run / 1.3, u1 = (run + L + width) / 1.3; run += L;
      for (const [x, y, u, v] of [[ax + nx, ay + ny, u0, 0], [ax - nx, ay - ny, u0, 1], [bx + nx, by + ny, u1, 0], [bx - nx, by - ny, u1, 1]]) { pos.push(x, h, -y); uv.push(u, v); }
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, opacity >= 1
      ? new THREE.MeshStandardMaterial({ color, map: M.paintColor, alphaMap: M.paintAlpha, alphaTest: 0.5, roughness: 0.62, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })
      : new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
    m.receiveShadow = true; parent.add(m); return m;
  }
  function flatPoly(points: Vec[], color: number, h: number, opacity: number, parent: THREE.Object3D) {
    const g = new THREE.ShapeGeometry(new THREE.Shape(points.map((p) => new THREE.Vector2(p.x, p.y)))); g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
    m.position.y = h; parent.add(m); return m;
  }
  for (const line of courseOutline()) ribbon(line, 0.07, 0xffffff);
  ribbon([{ x: C.auxLineX, y: 0 }, { x: C.auxLineX, y: C.baseH }], 0.06, 0xffffff);
  ribbon([{ x: C.startLineX, y: 0 }, { x: C.startLineX, y: C.baseH }], 0.06, 0xffffff);
  ribbon([{ x: C.cx - C.roadHalf - 0.25, y: REVERSE_LINE_Y }, { x: C.cx + C.roadHalf + 0.25, y: REVERSE_LINE_Y }], REVERSE_LINE_HALF * 2, 0xffb21a, 0.005);

  // 연습용 구역·참고 경로 (실제 시험장에는 없음)
  const guides = new THREE.Group(); scene.add(guides);
  flatPoly([{ x: C.startLineX, y: 0 }, { x: C.baseW, y: 0 }, { x: C.baseW, y: C.baseH }, { x: C.startLineX, y: C.baseH }], 0x1d4ed8, 0.003, 0.12, guides);
  flatPoly([{ x: C.cx - C.roadHalf, y: REVERSE_LINE_Y }, { x: C.cx + C.roadHalf, y: REVERSE_LINE_Y }, { x: C.cx + C.roadHalf, y: C.unloadLineY }, { x: C.cx - C.roadHalf, y: C.unloadLineY }], 0x1d4ed8, 0.003, 0.12, guides);
  const dashed = (points: Vec[], color: number) => {
    const g = new THREE.Group();
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], L = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.floor(L / 0.9));
      for (let k = 0; k < n; k += 2) { const t0 = k / n, t1 = Math.min(1, (k + 1) / n); ribbon([{ x: a.x + (b.x - a.x) * t0, y: a.y + (b.y - a.y) * t0 }, { x: a.x + (b.x - a.x) * t1, y: a.y + (b.y - a.y) * t1 }], 0.08, color, 0.006, 0.55, g); }
    }
    guides.add(g); return g;
  };
  const routeF = dashed(ROUTE_FORWARD, 0x3b82f6), routeR = dashed(ROUTE_REVERSE, 0xf59e0b);

  // 모양 도우미
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const rbox = (w: number, h: number, d: number, r: number, mat: THREE.Material, parent: THREE.Object3D, x: number, y: number, z: number) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), mat, parent, x, y, z);
  const UP = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
  const placeRod = (m: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => { _d.subVectors(b, a); const L = _d.length(); m.scale.set(1, L, 1); m.position.copy(a).addScaledVector(_d, 0.5); m.quaternion.setFromUnitVectors(UP, _d.normalize()); };
  const rod = (a: THREE.Vector3, b: THREE.Vector3, radius: number, mat: THREE.Material, parent: THREE.Object3D, seg = 12) => { const m = mesh(new THREE.CylinderGeometry(radius, radius, 1, seg), mat, parent); placeRod(m, a, b); return m; };

  // 드럼통
  const drum = new THREE.Group();
  mesh(new THREE.CylinderGeometry(DRUM.r, DRUM.r, DRUM.top - 0.02, 48, 1, true), M.drum, drum, 0, DRUM.top / 2);
  mesh(new THREE.CircleGeometry(DRUM.r - 0.01, 48).rotateX(-Math.PI / 2), M.drum, drum, 0, DRUM.top - 0.012);
  for (const hh of [0.01, DRUM.top - 0.01]) mesh(new THREE.TorusGeometry(DRUM.r - 0.004, 0.012, 8, 48).rotateX(Math.PI / 2), M.drum, drum, 0, hh);
  for (const hh of [0.3, 0.58]) mesh(new THREE.TorusGeometry(DRUM.r + 0.006, 0.014, 8, 48).rotateX(Math.PI / 2), M.drum, drum, 0, hh);
  for (const [bx, bz, br] of [[0.17, 0.05, 0.03], [-0.17, -0.02, 0.018]]) mesh(new THREE.CylinderGeometry(br, br, 0.012, 16), M.steel, drum, bx, DRUM.top - 0.004, bz);
  drum.position.copy(W(DRUM.x, DRUM.y)); scene.add(drum);

  // 파렛트 (포크 구멍은 판정과 같은 위치)
  const makePallet = (size: number, height: number, withCargo: boolean, mat: THREE.Material) => {
    const g = new THREE.Group(), half = size / 2, deck = 0.03, top = 0.02, blockH = height - deck - top;
    for (let i = 0; i < 7; i++) rbox(0.115, top, size, 0.004, mat, g, -half + 0.06 + i * ((size - 0.12) / 6), height - top / 2, 0);
    for (const x of [-half + 0.07, 0, half - 0.07]) rbox(0.14, deck, size, 0.004, mat, g, x, deck / 2, 0);
    for (const x of [-half + 0.07, 0, half - 0.07]) for (const [lat, w] of [[0, 2 * PALLET.pocketIn], [half - 0.06, 0.12], [-(half - 0.06), 0.12]]) rbox(0.14, blockH, w, 0.006, mat, g, x, deck + blockH / 2, -lat);
    if (withCargo) rbox(0.55, 0.45, 0.55, 0.012, M.cardboard, g, 0, height + 0.225, 0);
    scene.add(g); return g;
  };
  const stdPallet = makePallet(STD_PALLET.half * 2, STD_PALLET.top, false, M.woodOld);
  const movPallet = makePallet(PALLET.half * 2, PALLET.height, true, M.wood);

  // 지게차 (앞축 중심이 원점, +X 포크 방향, 왼쪽 = -Z)
  const truck = new THREE.Group(); scene.add(truck);
  rbox(2.35, 0.2, 0.92, 0.03, M.powder, truck, -0.85, 0.26, 0);
  rbox(1.95, 0.5, 1.08, 0.05, M.paint, truck, -0.6, 0.6, 0);
  {
    const s = new THREE.Shape(); s.moveTo(-1.45, 0.2); s.lineTo(-1.88, 0.2); s.quadraticCurveTo(-2.1, 0.22, -2.1, 0.55); s.lineTo(-2.1, 0.98); s.quadraticCurveTo(-2.08, 1.15, -1.9, 1.18); s.lineTo(-1.45, 1.18); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 16 }); g.translate(0, 0, -0.53);
    mesh(g, M.paint, truck);
    for (const z of [-0.4, 0.4]) { rbox(0.03, 0.08, 0.12, 0.01, M.tail, truck, -2.14, 0.9, z); rbox(0.03, 0.05, 0.08, 0.01, M.reverse, truck, -2.14, 0.78, z); }
    rod(v3(-2.16, 0.42, -0.06), v3(-2.16, 0.42, 0.06), 0.035, M.powder, truck);
  }
  rbox(0.75, 0.2, 1.0, 0.06, M.paintDark, truck, -1.12, 0.94, 0);
  rbox(0.46, 0.1, 0.5, 0.04, M.vinyl, truck, -1.08, 1.09, 0);
  rbox(0.1, 0.46, 0.5, 0.05, M.vinyl, truck, -1.34, 1.34, 0).rotation.z = 0.14;
  for (const z of [-0.29, 0.29]) rbox(0.34, 0.05, 0.07, 0.02, M.vinyl, truck, -1.1, 1.24, z);
  mesh(new THREE.BoxGeometry(0.7, 0.03, 0.92), M.plate, truck, -0.42, 0.86, 0);
  for (const z of [-0.6, 0.6]) mesh(new THREE.BoxGeometry(0.42, 0.025, 0.14), M.plate, truck, -0.55, 0.36, z);
  for (const z of [-0.52, 0.52]) rbox(0.72, 0.05, 0.26, 0.02, M.powder, truck, 0, 0.66, z);
  rbox(0.22, 0.3, 0.62, 0.05, M.powder, truck, -0.16, 0.99, 0);
  { const d = mesh(new THREE.PlaneGeometry(0.14, 0.07), M.display, truck, -0.275, 1.1, 0); d.rotation.y = -Math.PI / 2; d.rotation.x = -0.5; }
  const levers: THREE.Group[] = [];
  for (const z of [0.2, 0.27]) { const g = new THREE.Group(); g.position.set(-0.2, 1.12, z); truck.add(g); rod(v3(0, 0, 0), v3(-0.02, 0.2, 0), 0.008, M.chrome, g, 8); mesh(new THREE.SphereGeometry(0.026, 12, 10), M.vinyl, g, -0.02, 0.21, 0); levers.push(g); }
  rod(v3(-0.14, 0.98, 0), v3(-0.4, 1.2, 0), 0.025, M.powder, truck);
  const wheelSteer = new THREE.Group(); wheelSteer.position.set(-0.42, 1.22, 0); wheelSteer.rotation.z = 0.7; truck.add(wheelSteer);
  const swRot = new THREE.Group(); wheelSteer.add(swRot);
  mesh(new THREE.TorusGeometry(0.15, 0.017, 12, 40).rotateY(Math.PI / 2), M.vinyl, swRot);
  for (const a of [0, 2.1, 4.2]) { const sp = mesh(new THREE.BoxGeometry(0.012, 0.15, 0.02), M.powder, swRot, 0, Math.cos(a) * 0.075, Math.sin(a) * 0.075); sp.rotation.x = -a; }
  mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 16).rotateZ(Math.PI / 2), M.powder, swRot);
  mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 12).rotateZ(Math.PI / 2), M.vinyl, swRot, 0.035, 0.11, -0.1);
  const ROOF = 2.2;
  for (const s of [1, -1]) { rod(v3(0.02, 0.72, 0.52 * s), v3(-0.06, ROOF, 0.5 * s), 0.035, M.powder, truck); rod(v3(-1.5, 1.0, 0.5 * s), v3(-1.36, ROOF, 0.5 * s), 0.035, M.powder, truck); rod(v3(-1.4, ROOF, 0.5 * s), v3(-0.02, ROOF, 0.5 * s), 0.03, M.powder, truck); }
  for (const x of [-1.38, -0.04]) rod(v3(x, ROOF, -0.52), v3(x, ROOF, 0.52), 0.03, M.powder, truck);
  for (let i = 0; i < 6; i++) rbox(1.32, 0.022, 0.05, 0.008, M.powder, truck, -0.71, ROOF + 0.01, -0.4 + i * 0.16);
  for (const s of [1, -1]) { rbox(0.08, 0.07, 0.1, 0.02, M.powder, truck, 0.0, ROOF + 0.06, 0.46 * s); mesh(new THREE.CircleGeometry(0.03, 16).rotateY(Math.PI / 2), M.lens, truck, 0.041, ROOF + 0.06, 0.46 * s); }
  mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.09, 16), M.amber, truck, -1.3, ROOF + 0.07, -0.42);
  rbox(0.015, 0.09, 0.13, 0.01, M.glass, truck, 0.0, 1.62, 0.62).rotation.y = 0.25;
  const wheels: { pivot: THREE.Group; spin: THREE.Group; r: number; steerable: boolean }[] = [];
  const wheel = (r: number, w: number, x: number, lat: number, steerable: boolean) => {
    const pivot = new THREE.Group(); pivot.position.set(x, r, -lat); truck.add(pivot);
    const spin = new THREE.Group(); pivot.add(spin);
    const rimR = r * 0.58, sh = Math.min(0.045, w * 0.25);
    const prof = [[rimR, -w / 2], [r - sh, -w / 2], [r - sh * 0.3, -w / 2 + sh * 0.3], [r, -w / 2 + sh], [r, w / 2 - sh], [r - sh * 0.3, w / 2 - sh * 0.3], [r - sh, w / 2], [rimR, w / 2]].map(([a, b]) => new THREE.Vector2(a, b));
    mesh(new THREE.LatheGeometry(prof, 56).rotateX(Math.PI / 2), M.rubber, spin);
    mesh(new THREE.CylinderGeometry(rimR, rimR, w * 0.86, 32).rotateX(Math.PI / 2), M.paintDark, spin);
    const side = lat > 0 ? -1 : 1;
    mesh(new THREE.CylinderGeometry(rimR * 0.42, rimR * 0.42, 0.02, 20).rotateX(Math.PI / 2), M.steel, spin, 0, 0, side * (w * 0.43 + 0.008));
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8).rotateX(Math.PI / 2), M.chrome, spin, Math.cos(a) * rimR * 0.62, Math.sin(a) * rimR * 0.62, side * (w * 0.43 + 0.012)); }
    wheels.push({ pivot, spin, r, steerable });
  };
  wheel(V.frontTire.len / 2, V.frontTire.wid, 0, V.frontTire.lat, false); wheel(V.frontTire.len / 2, V.frontTire.wid, 0, -V.frontTire.lat, false);
  wheel(V.rearTire.len / 2, V.rearTire.wid, -V.wheelbase, V.rearTire.lat, true); wheel(V.rearTire.len / 2, V.rearTire.wid, -V.wheelbase, -V.rearTire.lat, true);
  // 마스트 (2단), 리프트 실린더, 체인, 틸트 실린더, 캐리지, 포크
  const PIVOT = { x: 0.36, y: 0.42 }, MAST_H = 2.25;
  const mast = new THREE.Group(); mast.position.set(PIVOT.x, PIVOT.y, 0); truck.add(mast);
  const channel = (parent: THREE.Object3D, z: number, h: number, inner: boolean) => {
    const g = new THREE.Group(); g.position.z = z; parent.add(g);
    const depth = inner ? 0.085 : 0.1, flange = 0.016, web = inner ? 0.05 : 0.06, dir = z > 0 ? -1 : 1;
    mesh(new THREE.BoxGeometry(depth, h, flange), M.steel, g, 0, h / 2, -dir * web / 2);
    mesh(new THREE.BoxGeometry(flange, h, web), M.steel, g, -depth / 2 + flange / 2, h / 2, 0);
    mesh(new THREE.BoxGeometry(flange, h, web), M.steel, g, depth / 2 - flange / 2, h / 2, 0);
  };
  for (const z of [-0.39, 0.39]) channel(mast, z, MAST_H, false);
  rbox(0.1, 0.08, 0.86, 0.01, M.steel, mast, 0, MAST_H - 0.04, 0); rbox(0.1, 0.1, 0.86, 0.01, M.steel, mast, -0.02, 0.12, 0);
  const innerMast = new THREE.Group(); mast.add(innerMast);
  for (const z of [-0.31, 0.31]) channel(innerMast, z, MAST_H - 0.05, true);
  rbox(0.09, 0.07, 0.7, 0.01, M.steel, innerMast, 0, MAST_H - 0.09, 0);
  for (const z of [-0.12, 0.12]) mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 20).rotateX(Math.PI / 2), M.steel, innerMast, 0.03, MAST_H - 0.05, z);
  mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 20), M.powder, mast, -0.07, 0.9, 0);
  const liftRod = mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 16), M.chrome, mast, -0.07, 1.6, 0);
  const chains = [-0.12, 0.12].map((z) => mesh(new THREE.BoxGeometry(0.014, 1, 0.032), M.forged, mast, 0.06, 0, z));
  const tiltRods = [-0.42, 0.42].map((z) => ({ barrel: mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 16), M.powder, truck), rod: mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 12), M.chrome, truck), z }));
  const carriage = new THREE.Group(); mast.add(carriage);
  const CX0 = V.a - PIVOT.x;
  rbox(0.06, 0.38, 1.04, 0.012, M.powder, carriage, CX0 - 0.04, 0.24, 0);
  rbox(0.05, 0.06, 1.04, 0.01, M.powder, carriage, CX0 - 0.03, 0.4, 0);
  for (let i = 0; i < 7; i++) rod(v3(CX0 - 0.05, 0.43, -0.45 + i * 0.15), v3(CX0 - 0.05, 1.12, -0.45 + i * 0.15), 0.011, M.powder, carriage, 8);
  rod(v3(CX0 - 0.05, 1.12, -0.5), v3(CX0 - 0.05, 1.12, 0.5), 0.02, M.powder, carriage);
  for (const s of [1, -1]) rod(v3(CX0 - 0.05, 0.43, 0.5 * s), v3(CX0 - 0.05, 1.12, 0.5 * s), 0.02, M.powder, carriage);
  {
    const L = V.forkLen, T = V.forkThick, s = new THREE.Shape();
    s.moveTo(-0.045, 0.5); s.lineTo(0, 0.5); s.lineTo(0, T + 0.035); s.quadraticCurveTo(0, T, 0.035, T); s.lineTo(L - 0.3, T); s.lineTo(L, 0.012); s.lineTo(L, 0); s.lineTo(-0.045, 0); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: V.forkHalfWid * 2 - 0.008, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 }); g.translate(0, 0, -(V.forkHalfWid - 0.004));
    for (const lat of [V.forkLat, -V.forkLat]) mesh(g, M.forged, carriage, CX0, 0, -lat);
    for (const lat of [V.forkLat, -V.forkLat]) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.006, V.forkHalfWid * 2 - 0.01), new THREE.MeshBasicMaterial({ color: 0xff9a1a })); t.position.set(CX0 + L - 0.05, T + 0.003, -lat); carriage.add(t); }
  }

  // 주변 (같은 재질끼리 합쳐서 그리기 횟수를 줄인다)
  {
    const parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
    const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Vector3();
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, matrix: THREE.Matrix4) => {
      const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(matrix);
      for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (!parts.has(mat)) parts.set(mat, []); parts.get(mat)!.push(g);
    };
    const at = (x: number, y: number, z: number, s = 1) => _m.compose(_p.set(x, y, z), _q.identity(), _s.setScalar(s)).clone();
    const rodM = (a: THREE.Vector3, b: THREE.Vector3) => { _e.subVectors(b, a); const L = _e.length(); _q.setFromUnitVectors(UP, _e.clone().normalize()); return _m.compose(_p.copy(a).addScaledVector(_e, 0.5), _q, _s.set(1, L, 1)).clone(); };
    const post = new THREE.CylinderGeometry(0.03, 0.03, 1, 8), rail = new THREE.CylinderGeometry(0.022, 0.022, 1, 8), pole = new THREE.CylinderGeometry(0.07, 0.07, 1, 10);
    const x0 = -7, x1 = C.cx + C.rOuter + 7, y0 = -7, y1 = C.unloadLineY + 6, H = 1.8;
    for (const [ax, ay, bx, by] of [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]]) {
      const L = Math.hypot(bx - ax, by - ay), ang = Math.atan2(by - ay, bx - ax);
      const netMat = M.fence.clone(); netMat.alphaMap = M.fence.alphaMap!.clone(); netMat.alphaMap.repeat.set(L / 1.6, H / 1.6); netMat.alphaMap.needsUpdate = true;
      const net = new THREE.Mesh(new THREE.PlaneGeometry(L, H), netMat); net.position.copy(W((ax + bx) / 2, (ay + by) / 2, H / 2 + 0.05)); net.rotation.y = ang; scene.add(net);
      for (let d = 0; d <= L + 0.01; d += 2.5) { const px = ax + Math.cos(ang) * d, py = ay + Math.sin(ang) * d; add(post, M.galv, rodM(W(px, py, 0), W(px, py, H + 0.1))); }
      add(rail, M.galv, rodM(W(ax, ay, H + 0.05), W(bx, by, H + 0.05)));
    }
    for (const [px, py] of [[x0 + 0.5, y0 + 0.5], [x1 - 0.5, y0 + 0.5], [x1 - 0.5, y1 - 0.5], [x0 + 0.5, y1 - 0.5]]) { add(pole, M.galv, rodM(W(px, py, 0), W(px, py, 7.5))); add(new THREE.BoxGeometry(0.5, 0.12, 0.3), M.powder, at(W(px, py).x, 7.55, W(px, py).z)); }
    rbox(6, 2.6, 2.4, 0.04, M.office, scene, x0 - 4, 1.3, -(y0 + 6)).rotation.y = Math.PI / 2;
    rbox(6.3, 0.12, 2.7, 0.03, M.panel, scene, x0 - 4, 2.66, -(y0 + 6)).rotation.y = Math.PI / 2;
    rbox(14, 6, 9, 0.05, M.panel, scene, CX - 4, 3, -(y1 + 14));
    const coneG = new THREE.LatheGeometry([[0.17, 0], [0.17, 0.03], [0.13, 0.03], [0.03, 0.68], [0, 0.7]].map(([a, b]) => new THREE.Vector2(a, b)), 24);
    const bandG = new THREE.CylinderGeometry(0.088, 0.112, 0.12, 24, 1, true), baseG = new THREE.BoxGeometry(0.38, 0.03, 0.38);
    for (const [cx2, cy2] of [[-1.2, -1.2], [-1.2, 3.8], [C.baseW + 2.2, -1.2], [C.baseW + 2.2, 3.6]]) { const w = W(cx2, cy2); add(coneG, M.cone, at(w.x, 0, w.z)); add(bandG, M.reflect, at(w.x, 0.36, w.z)); add(baseG, M.cone, at(w.x, 0.015, w.z)); }
    const Rt = rng(77), trunk = new THREE.CylinderGeometry(0.12, 0.18, 2.2, 8);
    for (let i = 0; i < 46; i++) {
      const side = i % 4, t = Rt();
      const px = side === 0 ? x0 - 8 - Rt() * 10 : side === 1 ? x1 + 8 + Rt() * 10 : x0 + t * (x1 - x0), py = side === 2 ? y0 - 8 - Rt() * 10 : side === 3 ? y1 + 22 + Rt() * 10 : y0 + t * (y1 - y0);
      const s = 0.8 + Rt() * 0.7, w = W(px, py), leaf = M.leaf[i % M.leaf.length];
      add(trunk, M.bark, at(w.x, 1.1 * s, w.z, s));
      for (let k = 0; k < 6; k++) {
        const geo = new THREE.IcosahedronGeometry(0.75 + Rt() * 0.55, 1), pos = geo.attributes.position, seed = Rt() * 100;
        for (let v = 0; v < pos.count; v++) { const x = pos.getX(v), y = pos.getY(v), z = pos.getZ(v), f = 0.86 + 0.26 * (Math.sin(x * 4.1 + seed) * Math.sin(y * 3.7 + seed * 1.3) * Math.sin(z * 4.3 + seed * 0.7) * 0.5 + 0.5); pos.setXYZ(v, x * f, y * f, z * f); }
        geo.computeVertexNormals();
        add(geo, leaf, at(w.x + (Rt() - 0.5) * 1.6 * s, (2.4 + Rt() * 1.9) * s, w.z + (Rt() - 0.5) * 1.6 * s, s));
      }
    }
    for (const [mat, geos] of parts) { const merged = mergeGeometries(geos, false); const m = new THREE.Mesh(merged, mat); m.receiveShadow = true; m.castShadow = mat === M.cone || mat === M.reflect; scene.add(m); }
  }

  // 실격 위치 기둥
  const faultGroup = new THREE.Group(); scene.add(faultGroup);
  const poleGeo = new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10), capGeo = new THREE.ConeGeometry(0.22, 0.4, 12);

  // 예상 경로 리본 (앞바퀴 하늘색, 차체 뒤 모서리 주황)
  const pathGroup = new THREE.Group(); scene.add(pathGroup);
  const PATH_N = 50;
  const dynRibbon = (width: number, color: number) => {
    const pos = new Float32Array(PATH_N * 6), idx: number[] = [];
    for (let i = 0; i < PATH_N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, depthWrite: false })); m.frustumCulled = false; m.renderOrder = 2; pathGroup.add(m);
    return (pts: Vec[]) => {
      for (let i = 0; i < PATH_N; i++) {
        const p = pts[Math.min(i, pts.length - 1)], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(0, Math.min(i, pts.length - 1) - 1)];
        let dx = q.x - o.x, dy = q.y - o.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        pos.set([p.x - dy * width / 2, 0.012, -(p.y + dx * width / 2), p.x + dy * width / 2, 0.012, -(p.y - dx * width / 2)], i * 6);
      }
      g.attributes.position.needsUpdate = true;
    };
  };
  const pathLines = [dynRibbon(0.08, 0x2fe6ff), dynRibbon(0.08, 0x2fe6ff), dynRibbon(0.07, 0xff8a1f), dynRibbon(0.07, 0xff8a1f)];
  function updatePath(s: SimState, lever: -1 | 0 | 1) {
    const dir = lever !== 0 ? lever : Math.sign(s.v) || 1;
    let x = s.x, y = s.y, psi = s.psi; const ds = 0.1;
    const tracks: Vec[][] = [[], [], [], []];
    const pts: [number, number][] = [[0, V.frontTire.lat + 0.1], [0, -V.frontTire.lat - 0.1], [V.bodyRear, V.bodyHalf], [V.bodyRear, -V.bodyHalf]];
    for (let i = 0; i < PATH_N; i++) {
      const c = Math.cos(psi), sn = Math.sin(psi);
      pts.forEach(([a, l], k) => tracks[k].push({ x: x + c * a - sn * l, y: y + sn * a + c * l }));
      x += c * ds * dir; y += sn * ds * dir; psi += (-Math.tan(s.steer) / V.wheelbase) * ds * dir;
    }
    tracks.forEach((t, k) => pathLines[k](t));
  }

  // 후처리 (고화질)
  let composer: EffectComposer | null = null, postLoading = false;
  async function setupPost() {
    if (postLoading) return; postLoading = true;
    try {
      const [{ EffectComposer }, { RenderPass }, { GTAOPass }, { OutputPass }] = await Promise.all([
        import("three/examples/jsm/postprocessing/EffectComposer.js"), import("three/examples/jsm/postprocessing/RenderPass.js"),
        import("three/examples/jsm/postprocessing/GTAOPass.js"), import("three/examples/jsm/postprocessing/OutputPass.js")]);
      const size = renderer.getDrawingBufferSize(new THREE.Vector2());
      const c = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 }));
      c.addPass(new RenderPass(scene, camera));
      const gtao = new GTAOPass(scene, camera, size.x, size.y);
      gtao.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1.4, thickness: 1.0, scale: 1.0, samples: 12 });
      gtao.blendIntensity = 0.85;
      c.addPass(gtao); c.addPass(new OutputPass());
      composer = c; resize();
    } catch { composer = null; }
  }

  let camMode: CameraMode = "chase", snap = true, lastX = NaN, lastY = NaN, wheelRot = 0;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), tmp = new THREE.Vector3();
  const local = (x: number, y: number, z: number) => tmp.set(x, y, z).applyMatrix4(truck.matrixWorld).clone();

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
  }
  function setQuality(q: Quality) {
    quality = q;
    renderer.setPixelRatio(Math.min(q === "high" ? 2 : 1.5, window.devicePixelRatio || 1));
    const size = q === "high" ? 4096 : 2048;
    if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); sun.shadow.map?.dispose(); (sun.shadow as { map: unknown }).map = null; }
    if (q === "high" && !composer) void setupPost();
    resize();
  }
  setQuality(quality);

  function render(s: SimState, extras: FrameExtras, dt: number) {
    // 차체·바퀴·마스트
    truck.position.copy(W(s.x, s.y)); truck.rotation.y = s.psi;
    mast.rotation.z = -s.tilt; carriage.position.y = s.h - PIVOT.y;
    if (Number.isFinite(lastX)) wheelRot -= Math.hypot(s.x - lastX, s.y - lastY) * Math.sign(s.v || 1);
    lastX = s.x; lastY = s.y;
    for (const w of wheels) { w.spin.rotation.z = wheelRot / w.r; if (w.steerable) w.pivot.rotation.y = s.steer; }
    swRot.rotation.x = (-extras.wheelDeg * Math.PI) / 180;
    truck.updateMatrixWorld(true);
    const inner = Math.max(0, (s.h - 0.05) / 2); innerMast.position.y = inner;
    const rodLen = 0.66 + inner; liftRod.scale.y = rodLen; liftRod.position.y = 1.5 + rodLen / 2;
    for (const c of chains) { const top = MAST_H - 0.05 + inner, bottom = s.h - PIVOT.y + 0.4; c.scale.y = Math.max(0.05, top - bottom); c.position.y = (top + bottom) / 2; }
    for (const tr of tiltRods) { _a.set(-0.15, 0.7, tr.z); _b.set(0, 0.62, tr.z); mast.localToWorld(_b); truck.worldToLocal(_b); const mid = _a.clone().lerp(_b, 0.55); placeRod(tr.barrel, _a, mid); placeRod(tr.rod, mid.clone().lerp(_a, 0.1), _b); }
    levers[0].rotation.z = -extras.lift * 0.4; levers[1].rotation.z = -extras.tilt * 0.4;
    M.reverse.emissiveIntensity = extras.lever === -1 ? 2 : 0;
    M.amber.emissiveIntensity = Math.sin(s.t * 9) > 0.4 ? 2.2 : 0.1;
    // 파렛트
    const pl = s.pallet.where === "carried" ? carriedPose(s) : s.pallet;
    movPallet.position.copy(W(pl.x, pl.y, pl.bottom)); movPallet.rotation.set(s.pallet.where === "fallen" ? 0.35 : 0, pl.angle, 0);
    stdPallet.position.copy(W(s.std.x, s.std.y, 0)); stdPallet.rotation.y = Math.PI / 2;
    // 안내·경로·실격
    guides.visible = extras.showGuides;
    routeF.visible = ["ready", "start", "pickup", "forward", "unload"].includes(s.phase); routeR.visible = !routeF.visible;
    pathGroup.visible = extras.showPath; if (extras.showPath) updatePath(s, extras.lever);
    while (faultGroup.children.length > s.faults.length) faultGroup.remove(faultGroup.children[faultGroup.children.length - 1]);
    while (faultGroup.children.length < s.faults.length) {
      const f = s.faults[faultGroup.children.length], g = new THREE.Group();
      const p = new THREE.Mesh(poleGeo, M.fault); p.position.copy(W(f.x, f.y, 1.1));
      const cap = new THREE.Mesh(capGeo, M.fault); cap.position.copy(W(f.x, f.y, 2.4)); cap.rotation.x = Math.PI; g.add(p, cap); faultGroup.add(g);
    }
    // 카메라
    let pos: THREE.Vector3, look: THREE.Vector3;
    camera.up.set(0, 1, 0);
    if (camMode === "cab") { pos = local(-0.95, 1.9, 0); look = local(4.5, 0.55, 0); camera.fov = 72; }
    else if (camMode === "chase") { pos = local(-7.2, 4.4, 0); look = local(1.4, 0.7, 0); camera.fov = 58; }
    else if (camMode === "side") { pos = local(1.0, 1.15, -4.6); look = local(1.0, 0.75, 0); camera.fov = 50; }
    else { pos = W(s.x, s.y, 17).add(new THREE.Vector3(0.001, 0, 0)); look = W(s.x, s.y, 0); camera.fov = 55; camera.up.set(0, 0, -1); }
    camera.position.lerp(pos, snap || camMode === "cab" ? 1 : 1 - Math.exp(-dt * 5)); camera.lookAt(look); snap = false;
    camera.updateProjectionMatrix();
    for (const g of faultGroup.children) g.visible = camMode !== "cab" || (g.children[0] as THREE.Mesh).position.distanceTo(truck.position) > 4;
    // 해·하늘
    const t = W(s.x, s.y); sun.target.position.copy(t); sun.position.copy(t).addScaledVector(sunDir, 60); sun.target.updateMatrixWorld(); sky.position.copy(camera.position);
    if (quality === "high" && composer) composer.render(); else renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      for (const mat of mats) { for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose(); mat.dispose(); }
    });
    scene.environment?.dispose(); composer?.dispose(); renderer.dispose();
  }

  return {
    render, resize, setQuality, dispose,
    setCamera(mode: CameraMode) { camMode = mode; snap = true; },
    resetWheels() { lastX = NaN; lastY = NaN; snap = true; },
  };
}
export type ForkliftScene = ReturnType<typeof createForkliftScene>;
