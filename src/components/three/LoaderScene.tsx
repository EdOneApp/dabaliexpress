"use client";
import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { ease, ellipseRing, ellipseShape, extrude, forkShape, rng, seg, spoonHandleShape, spoonHeadShape, spoonNeckShape } from "./shapes";

const WHITE = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 });
const YELLOW = new THREE.MeshPhysicalMaterial({ color: "#ffd800", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1, emissive: "#ff9d00", emissiveIntensity: 0.12 });
const RED = new THREE.MeshPhysicalMaterial({ color: "#e30a13", roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.2 });

function Cutlery({ progress }: { progress: MutableRefObject<number> }) {
  const fork = useRef<THREE.Group>(null);
  const spoon = useRef<THREE.Group>(null);
  const plate = useRef<THREE.Group>(null);
  const all = useRef<THREE.Group>(null);
  const grains = useRef<THREE.InstancedMesh>(null);

  const geo = useMemo(
    () => ({
      fork: extrude(forkShape()),
      head: extrude(spoonHeadShape(), { depth: 0.1, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.05, bevelSegments: 6, curveSegments: 48 }),
      neck: extrude(spoonNeckShape()),
      handle: extrude(spoonHandleShape()),
      disc: extrude(ellipseShape(2.6, 1.45), { depth: 0.18, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 4, curveSegments: 64 }),
      rim: extrude(ellipseRing(2.6, 1.45, 0.14), { depth: 0.26, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3, curveSegments: 64 }),
      grain: new THREE.IcosahedronGeometry(0.045, 1),
    }),
    [],
  );

  const burst = useMemo(() => {
    const r = rng(21);
    return Array.from({ length: 160 }, () => {
      const a = r() * Math.PI * 2;
      const s = 2 + r() * 3.5;
      return { dir: new THREE.Vector3(Math.cos(a) * s, Math.sin(a) * s * 0.75, (r() - 0.5) * 3), spin: r() * 6, yellow: r() > 0.45 };
    });
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colors = useMemo(() => {
    const c = new Float32Array(burst.length * 3);
    burst.forEach((b, i) => new THREE.Color(b.yellow ? "#ffd800" : "#fff6e0").toArray(c, i * 3));
    return c;
  }, [burst]);

  useFrame((state) => {
    const p = progress.current;
    const t = state.clock.elapsedTime;

    // Plat elliptique : arrive en tournant
    const pp = ease.outBack(seg(p, 0.02, 0.34));
    if (plate.current) {
      plate.current.scale.setScalar(Math.max(0.0001, pp));
      plate.current.rotation.y = (1 - ease.outExpo(seg(p, 0.02, 0.4))) * -Math.PI * 1.5;
    }

    // Fourchette depuis la droite, cuillère depuis la gauche : elles se croisent en X
    const f = ease.outExpo(seg(p, 0.22, 0.62));
    const sp = ease.outExpo(seg(p, 0.3, 0.7));
    if (fork.current) {
      fork.current.position.set(THREE.MathUtils.lerp(6, 0.05, f), THREE.MathUtils.lerp(3, 0, f), THREE.MathUtils.lerp(2, 0.35, f));
      fork.current.rotation.set(0, (1 - f) * Math.PI * 3, THREE.MathUtils.lerp(-2.4, -0.62, f));
    }
    if (spoon.current) {
      spoon.current.position.set(THREE.MathUtils.lerp(-6, -0.05, sp), THREE.MathUtils.lerp(-3, 0, sp), THREE.MathUtils.lerp(2, 0.55, sp));
      spoon.current.rotation.set(0, (1 - sp) * -Math.PI * 3, THREE.MathUtils.lerp(2.6, 0.66, sp));
    }

    // Respiration finale + suivi souris léger
    if (all.current) {
      const settle = seg(p, 0.62, 1);
      all.current.rotation.x = THREE.MathUtils.lerp(all.current.rotation.x, -state.pointer.y * 0.25 + Math.sin(t * 1.3) * 0.05 * settle, 0.08);
      all.current.rotation.y = THREE.MathUtils.lerp(all.current.rotation.y, state.pointer.x * 0.35 + Math.sin(t * 0.9) * 0.08 * settle, 0.08);
      all.current.position.y = 0.35 + Math.sin(t * 1.6) * 0.06 * settle;
    }

    // Éclats d'attiéké et de maïs au moment du « clac »
    const b = seg(p, 0.66, 1);
    if (grains.current) {
      burst.forEach((g, i) => {
        const e = ease.outExpo(b);
        dummy.position.set(g.dir.x * e, g.dir.y * e + 0.35, g.dir.z * e - 0.5);
        dummy.rotation.set(g.spin * b, g.spin * 0.6 * b, 0);
        dummy.scale.setScalar(b > 0 ? (1 - b * 0.7) * (g.yellow ? 1.3 : 1) : 0.0001);
        dummy.updateMatrix();
        grains.current!.setMatrixAt(i, dummy.matrix);
      });
      grains.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <group ref={all} position={[0, 0.35, 0]}>
        <group ref={plate}>
          <mesh geometry={geo.disc} material={RED} position={[0, 0, -0.3]} />
          <mesh geometry={geo.rim} material={WHITE} position={[0, 0, -0.27]} />
        </group>
        <group ref={fork} scale={0.95}>
          <mesh geometry={geo.fork} material={WHITE} />
        </group>
        <group ref={spoon} scale={0.95}>
          <group position={[0, 0.02, 0]}>
            <mesh geometry={geo.head} material={WHITE} position={[0, -0.05, 0]} />
            <mesh geometry={geo.neck} material={WHITE} />
            <mesh geometry={geo.handle} material={YELLOW} />
          </group>
        </group>
      </group>
      <instancedMesh ref={grains} args={[geo.grain, undefined, burst.length]}>
        <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
        <meshStandardMaterial roughness={0.5} />
      </instancedMesh>
    </>
  );
}

export default function LoaderScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas camera={{ position: [0, 0, 7.4], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#ffb000" />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} color="#fff3c4" />
        <Lightformer intensity={2} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#ffd800" />
        <Lightformer intensity={1.5} position={[5, -1, 2]} scale={[2, 6, 1]} color="#ff4b3a" />
      </Environment>
      <Cutlery progress={progress} />
    </Canvas>
  );
}
