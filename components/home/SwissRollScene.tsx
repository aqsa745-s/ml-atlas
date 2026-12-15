"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { makeSwissRoll, viridis } from "@/lib/swissroll";

/** morph ∈ [0,1]: 0 = rolled in 3D, 1 = isometrically unrolled sheet. */
function Cloud({ n, reduce, onMorph }: { n: number; reduce: boolean; onMorph: (m: number) => void }) {
  const { roll, flat, param } = useMemo(() => makeSwissRoll(n, 7), [n]);
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(roll), 3));
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.set(viridis(param[i]), i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [roll, param, n]);
  const group = useRef<THREE.Group>(null);
  const last = useRef(-1);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Hold rolled, ease to flat, hold, ease back. Static pose if motion is reduced.
    const wave = reduce ? 0 : Math.min(Math.max(Math.sin(t * 0.45) * 1.7, -1), 1) * 0.5 + 0.5;
    const m = wave * wave * (3 - 2 * wave);
    const pos = geom.getAttribute("position") as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    for (let i = 0; i < a.length; i++) a[i] = roll[i] + (flat[i] - roll[i]) * m;
    pos.needsUpdate = true;
    if (group.current && !reduce) group.current.rotation.y = t * 0.12;
    if (Math.abs(m - last.current) > 0.01) { last.current = m; onMorph(m); }
  });

  return (
    <group ref={group}>
      <points geometry={geom}>
        <pointsMaterial size={0.045} vertexColors sizeAttenuation transparent opacity={0.92} />
      </points>
    </group>
  );
}

export default function SwissRollScene({ reduce, onMorph }: { reduce: boolean; onMorph: (m: number) => void }) {
  return (
    <Canvas camera={{ position: [0, 1.2, 7.5], fov: 45 }} dpr={[1, 1.75]}>
      <Cloud n={2600} reduce={reduce} onMorph={onMorph} />
      <OrbitControls enablePan={false} enableDamping minDistance={4} maxDistance={12} />
    </Canvas>
  );
}
