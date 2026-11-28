import * as THREE from "three";

/** Fourchette (profil 2D, dents vers +Y), unités ~ 1 = largeur de la tête. */
export function forkShape() {
  const s = new THREE.Shape();
  const tw = 0.11; // largeur d'une dent
  const gap = 0.07;
  const top = 1.55;
  const base = 0.95;
  const x0 = -(tw * 4 + gap * 3) / 2;
  s.moveTo(x0, base);
  s.lineTo(x0, top);
  for (let i = 0; i < 4; i++) {
    const a = x0 + i * (tw + gap);
    s.lineTo(a + tw, top);
    if (i < 3) {
      s.lineTo(a + tw, base + 0.12);
      s.lineTo(a + tw + gap, base + 0.12);
      s.lineTo(a + tw + gap, top);
    }
  }
  const x1 = -x0;
  s.lineTo(x1, base);
  s.bezierCurveTo(x1, 0.72, 0.18, 0.62, 0.1, 0.5);
  s.lineTo(0.11, -1.25);
  s.quadraticCurveTo(0.11, -1.42, 0, -1.42);
  s.quadraticCurveTo(-0.11, -1.42, -0.11, -1.25);
  s.lineTo(-0.1, 0.5);
  s.bezierCurveTo(-0.18, 0.62, x0, 0.72, x0, base);
  return s;
}

/** Cuillère : cuilleron ovale + début de manche (le reste du manche est un objet séparé, jaune). */
export function spoonHeadShape() {
  const s = new THREE.Shape();
  s.absellipse(0, 1.05, 0.42, 0.58, 0, Math.PI * 2, false, 0);
  return s;
}

export function spoonNeckShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.07, 0.55);
  s.bezierCurveTo(-0.08, 0.3, -0.1, 0.1, -0.11, 0);
  s.lineTo(0.11, 0);
  s.bezierCurveTo(0.1, 0.1, 0.08, 0.3, 0.07, 0.55);
  s.closePath();
  return s;
}

export function spoonHandleShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.11, 0.02);
  s.lineTo(0.11, 0.02);
  s.lineTo(0.14, -1.3);
  s.quadraticCurveTo(0.14, -1.46, 0, -1.46);
  s.quadraticCurveTo(-0.14, -1.46, -0.14, -1.3);
  s.closePath();
  return s;
}

export const EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.12,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.035,
  bevelSegments: 4,
  curveSegments: 32,
};

export function extrude(shape: THREE.Shape, opts: THREE.ExtrudeGeometryOptions = EXTRUDE) {
  const g = new THREE.ExtrudeGeometry(shape, opts);
  g.translate(0, 0, -(opts.depth ?? 0) / 2);
  return g;
}

/** Disque elliptique façon enseigne (rouge, liseré blanc). */
export function ellipseShape(rx: number, ry: number) {
  const s = new THREE.Shape();
  s.absellipse(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
  return s;
}

export function ellipseRing(rx: number, ry: number, w: number) {
  const s = ellipseShape(rx + w, ry + w);
  const hole = new THREE.Path();
  hole.absellipse(0, 0, rx, ry, 0, Math.PI * 2, true, 0);
  s.holes.push(hole);
  return s;
}

/** Pseudo-aléatoire déterministe (rendus identiques d'une visite à l'autre). */
export function rng(seed = 7) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const ease = {
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  outBack: (t: number) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
  inOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
