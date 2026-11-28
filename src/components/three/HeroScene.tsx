"use client";
import { useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import { Environment, Float, Lightformer, RoundedBox, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { rng } from "./shapes";

/* ------------------------------------------------------------------ */
/* Un garba en 3D : assiette blanche liserée de rouge, dôme d'attiéké, */
/* thon frit, tomates, oignons, piments et alloco qui gravitent.      */
/* ------------------------------------------------------------------ */

const mat = {
  plate: new THREE.MeshPhysicalMaterial({ color: "#fffaf0", roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }),
  rim: new THREE.MeshPhysicalMaterial({ color: "#e30a13", roughness: 0.25, clearcoat: 1 }),
  fish: new THREE.MeshStandardMaterial({ color: "#b8641c", roughness: 0.55, metalness: 0.05 }),
  fishDark: new THREE.MeshStandardMaterial({ color: "#7a3a0e", roughness: 0.6 }),
  tomato: new THREE.MeshPhysicalMaterial({ color: "#e8291c", roughness: 0.35, clearcoat: 0.6 }),
  tomatoIn: new THREE.MeshStandardMaterial({ color: "#ff7a5c", roughness: 0.5 }),
  onion: new THREE.MeshPhysicalMaterial({ color: "#f3d6ef", roughness: 0.3, transmission: 0.2, thickness: 0.2, clearcoat: 0.8 }),
  chiliR: new THREE.MeshPhysicalMaterial({ color: "#d4060f", roughness: 0.2, clearcoat: 1 }),
  chiliG: new THREE.MeshPhysicalMaterial({ color: "#2f9e2a", roughness: 0.25, clearcoat: 1 }),
  stem: new THREE.MeshStandardMaterial({ color: "#3f6b1d", roughness: 0.6 }),
  alloco: new THREE.MeshPhysicalMaterial({ color: "#f0a020", roughness: 0.45, clearcoat: 0.5, emissive: "#7a3000", emissiveIntensity: 0.15 }),
};

function Attieke({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(0.05, 0), []);
  const { matrices, colors } = useMemo(() => {
    const r = rng(3);
    const m: THREE.Matrix4[] = [];
    const c = new Float32Array(count * 3);
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      // Dôme : rayon 1.15, hauteur 0.75, grains denses en surface
      const a = r() * Math.PI * 2;
      const rr = Math.sqrt(r()) * 1.15;
      const h = 0.75 * Math.cos((rr / 1.15) * (Math.PI / 2)) * (0.75 + r() * 0.25);
      d.position.set(Math.cos(a) * rr, 0.12 + h, Math.sin(a) * rr);
      d.rotation.set(r() * 3, r() * 3, r() * 3);
      d.scale.setScalar(0.7 + r() * 0.6);
      d.updateMatrix();
      m.push(d.matrix.clone());
      col.setHSL(0.12 + r() * 0.03, 0.55, 0.86 + r() * 0.08).toArray(c, i * 3);
    }
    return { matrices: m, colors: c };
  }, [count]);
  useLayoutEffect(() => {
    if (!ref.current) return;
    matrices.forEach((m, i) => ref.current!.setMatrixAt(i, m));
    ref.current.instanceMatrix.needsUpdate = true;
  }, [matrices]);
  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} castShadow>
      <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      <meshStandardMaterial roughness={0.75} />
    </instancedMesh>
  );
}

function Fish(props: ThreeElements["group"]) {
  const body = useMemo(() => {
    const g = new THREE.SphereGeometry(0.5, 40, 24);
    g.scale(1.55, 0.42, 0.62);
    return g;
  }, []);
  const tail = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0.55, 0.38);
    s.quadraticCurveTo(0.45, 0, 0.55, -0.38);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 });
    g.translate(0, 0, -0.025);
    return g;
  }, []);
  return (
    <group {...props}>
      <mesh geometry={body} material={mat.fish} castShadow />
      <mesh geometry={tail} material={mat.fishDark} position={[0.72, 0, 0]} rotation={[Math.PI / 2, 0, 0]} />
      {[-0.35, -0.05, 0.25].map((x) => (
        <mesh key={x} position={[x, 0.2, 0]} rotation={[0, 0, 0.5]} material={mat.fishDark}>
          <boxGeometry args={[0.03, 0.06, 0.5]} />
        </mesh>
      ))}
      <mesh position={[-0.62, 0.05, 0.2]} material={mat.fishDark}>
        <sphereGeometry args={[0.04, 12, 12]} />
      </mesh>
    </group>
  );
}

function TomatoSlice(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh material={mat.tomato}>
        <cylinderGeometry args={[0.3, 0.3, 0.07, 32]} />
      </mesh>
      <mesh material={mat.tomatoIn} position={[0, 0.036, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.005, 32]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[Math.cos((i / 5) * Math.PI * 2) * 0.13, 0.04, Math.sin((i / 5) * Math.PI * 2) * 0.13]} material={mat.tomato}>
          <sphereGeometry args={[0.045, 10, 10]} />
        </mesh>
      ))}
    </group>
  );
}

function OnionRing(props: ThreeElements["mesh"]) {
  return (
    <mesh material={mat.onion} {...props}>
      <torusGeometry args={[0.24, 0.045, 14, 40]} />
    </mesh>
  );
}

function Chili({ green = false, ...props }: ThreeElements["group"] & { green?: boolean }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.25, 0.05, 0), new THREE.Vector3(0.5, 0, 0), new THREE.Vector3(0.7, -0.12, 0)]);
    const g = new THREE.TubeGeometry(curve, 32, 0.07, 14, false);
    const pos = g.attributes.position;
    // Effilé vers la pointe
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const t = Math.min(1, Math.max(0, v.x / 0.7));
      const k = 1 - t * 0.85;
      const center = curve.getPoint(t);
      v.sub(center).multiplyScalar(k).add(center);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={green ? mat.chiliG : mat.chiliR} castShadow />
      <mesh position={[-0.04, 0.02, 0]} rotation={[0, 0, 1]} material={mat.stem}>
        <cylinderGeometry args={[0.025, 0.035, 0.14, 8]} />
      </mesh>
    </group>
  );
}

function Alloco(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <RoundedBox args={[0.34, 0.2, 0.26]} radius={0.07} smoothness={3} material={mat.alloco} castShadow />
    </group>
  );
}

function Plate({ scroll, mobile }: { scroll: MutableRefObject<number>; mobile: boolean }) {
  const root = useRef<THREE.Group>(null);
  const plate = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.2, 0),
      new THREE.Vector2(1.45, 0.06),
      new THREE.Vector2(1.95, 0.28),
      new THREE.Vector2(2.05, 0.34),
      new THREE.Vector2(2.02, 0.38),
      new THREE.Vector2(1.9, 0.33),
      new THREE.Vector2(1.4, 0.13),
      new THREE.Vector2(0, 0.1),
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);
  useFrame((state, dt) => {
    if (!root.current) return;
    const s = scroll.current;
    root.current.rotation.y += dt * 0.18;
    const tx = 0.55 + -state.pointer.y * 0.18 + s * 0.6;
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, tx, 0.06);
    root.current.rotation.z = THREE.MathUtils.lerp(root.current.rotation.z, state.pointer.x * 0.15, 0.06);
    root.current.position.y = -0.35 - s * 1.2;
    root.current.scale.setScalar(1 - s * 0.25);
  });
  return (
    <group ref={root} rotation={[0.55, 0, 0]} position={[0, -0.35, 0]}>
      <mesh geometry={plate} material={mat.plate} receiveShadow />
      <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat.rim}>
        <torusGeometry args={[1.98, 0.035, 10, 96]} />
      </mesh>
      <Attieke count={mobile ? 900 : 1800} />
      <Fish position={[0.1, 0.95, 0.1]} rotation={[0.1, 0.5, -0.15]} />
      <TomatoSlice position={[-0.95, 0.48, 0.55]} rotation={[0.5, 0, 0.3]} />
      <TomatoSlice position={[-0.55, 0.62, -0.75]} rotation={[-0.4, 0, 0.2]} />
      <OnionRing position={[0.75, 0.62, 0.65]} rotation={[1.2, 0.2, 0]} />
      <OnionRing position={[0.45, 0.82, -0.35]} rotation={[1.4, -0.3, 0.2]} />
      <Chili position={[0.95, 0.55, -0.5]} rotation={[0.3, 0.8, 0.2]} />
      <Chili green position={[-0.2, 0.9, 0.8]} rotation={[0.2, -0.4, -0.1]} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (i / 7) * Math.PI * 2 + 0.4;
        return <Alloco key={i} position={[Math.cos(a) * 1.55, 0.3, Math.sin(a) * 1.55]} rotation={[0.1, -a, 0.15]} />;
      })}
    </group>
  );
}

function Orbiters({ mobile }: { mobile: boolean }) {
  const items = useMemo(() => {
    const r = rng(11);
    const kinds = ["tomato", "onion", "chili", "alloco", "chiliG", "alloco", "onion", "tomato", "chili", "alloco"] as const;
    return kinds.slice(0, mobile ? 6 : 10).map((k, i) => {
      const a = (i / (mobile ? 6 : 10)) * Math.PI * 2;
      const rad = 3.1 + r() * 0.9;
      return { k, pos: [Math.cos(a) * rad, Math.sin(a) * 1.7 + 0.2, -0.6 - r() * 1.6] as [number, number, number], rot: [r() * 3, r() * 3, r() * 3] as [number, number, number], s: 0.9 + r() * 0.5 };
    });
  }, [mobile]);
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={1.4 + (i % 3) * 0.4} rotationIntensity={1.4} floatIntensity={1.6}>
          <group position={it.pos} rotation={it.rot} scale={it.s}>
            {it.k === "tomato" && <TomatoSlice />}
            {it.k === "onion" && <OnionRing />}
            {it.k === "chili" && <Chili />}
            {it.k === "chiliG" && <Chili green />}
            {it.k === "alloco" && <Alloco />}
          </group>
        </Float>
      ))}
    </>
  );
}

function Steam() {
  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(255,255,255,0.55)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  const puffs = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ x: (i % 3) * 0.4 - 0.4, off: i / 9 })), []);
  useFrame((state) => {
    ref.current?.children.forEach((child, i) => {
      const t = (state.clock.elapsedTime * 0.18 + puffs[i].off) % 1;
      child.position.set(puffs[i].x + Math.sin(t * 6 + i) * 0.15, 0.6 + t * 2.4, 0.3);
      child.scale.setScalar(0.6 + t * 1.4);
      ((child as THREE.Sprite).material as THREE.SpriteMaterial).opacity = Math.sin(t * Math.PI) * 0.35;
    });
  });
  return (
    <group ref={ref}>
      {puffs.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial map={tex} transparent depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

export default function HeroScene({ scroll, mobile = false }: { scroll: MutableRefObject<number>; mobile?: boolean }) {
  return (
    <Canvas shadows camera={{ position: [0, 1.4, 7.2], fov: 38 }} dpr={[1, mobile ? 1.4 : 1.8]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 4]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 1, 3]} intensity={35} color="#ffb000" />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 5, 3]} scale={[8, 3, 1]} color="#fff3d1" />
        <Lightformer intensity={2.2} position={[-6, 1, 1]} scale={[2, 8, 1]} color="#ffd800" />
        <Lightformer intensity={1.6} position={[6, 0, 1]} scale={[2, 8, 1]} color="#ff5a3c" />
      </Environment>
      <group position={[mobile ? 0 : 0.55, 0.1, 0]} scale={mobile ? 0.92 : 0.86}>
        <Plate scroll={scroll} mobile={mobile} />
        <Steam />
      </group>
      <Orbiters mobile={mobile} />
      <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={9} blur={2.6} far={3} color="#6e0507" />
    </Canvas>
  );
}
