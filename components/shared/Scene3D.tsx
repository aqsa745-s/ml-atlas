"use client";
import { Canvas } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";

/** Labelled axes: red-free, colour-blind-safe (cyan x, violet y, emerald z). */
export function AxesLabelled({ size = 3, labels = ["x", "y", "z"] }: { size?: number; labels?: [string, string, string] }) {
  const axes: [string, [number, number, number]][] = [
    ["#D9B08C", [size, 0, 0]], ["#FFCB9A", [0, size, 0]], ["#D1E8E2", [0, 0, size]],
  ];
  return (
    <group>
      {axes.map(([color, end], i) => (
        <group key={i}>
          <Line points={[[0, 0, 0], end]} color={color} lineWidth={1.5} />
          <Html position={end} center style={{ pointerEvents: "none" }}>
            <span className="rounded bg-bg/70 px-1 font-mono text-xs" style={{ color }}>{labels[i]}</span>
          </Html>
        </group>
      ))}
    </group>
  );
}

export default function Scene3D({ children, camera = [4, 3, 5], ariaLabel, controls = true, autoRotate = false, className = "h-[420px]" }: {
  children: React.ReactNode; camera?: [number, number, number]; ariaLabel: string; controls?: boolean; autoRotate?: boolean; className?: string;
}) {
  return (
    <div className={`glass w-full overflow-hidden rounded-xl ${className}`} role="img" aria-label={ariaLabel}>
      <Canvas camera={{ position: camera, fov: 50 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          {children}
          {controls && <OrbitControls enableDamping autoRotate={autoRotate} />}
        </Suspense>
      </Canvas>
    </div>
  );
}
