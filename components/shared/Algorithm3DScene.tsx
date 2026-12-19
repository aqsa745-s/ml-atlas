"use client";
import { useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import type { Group, Mesh } from "three";

const C = {
  cyan: "#62D7E8",
  blue: "#5D8BFF",
  violet: "#A78BFA",
  pink: "#F08BC3",
  amber: "#F6B96B",
  mint: "#71E0C0",
  white: "#E8F1FF",
};

function MotionGroup({ children, speed = 0.16 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.055;
  });
  return <group ref={ref}>{children}</group>;
}

function PulseOrb({ position, color, size = 0.12, phase = 0 }: { position: [number, number, number]; color: string; size?: number; phase?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2 + phase) * 0.13;
    ref.current.scale.setScalar(pulse);
  });
  return <mesh ref={ref} position={position}>
    <sphereGeometry args={[size, 20, 20]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} roughness={0.28} metalness={0.18} />
  </mesh>;
}

function DotField({ points, color, size = 0.055 }: { points: [number, number, number][]; color: string; size?: number }) {
  return <>{points.map((p, i) => <mesh key={i} position={p}>
    <sphereGeometry args={[size, 12, 12]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.14} />
  </mesh>)}</>;
}

function Ring({ radius, color, rotation = [Math.PI / 2, 0, 0], speed = 0.25 }: { radius: number; color: string; rotation?: [number, number, number]; speed?: number }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed; });
  return <group ref={ref} rotation={rotation}>
    <mesh><torusGeometry args={[radius, 0.012, 8, 100]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} /></mesh>
  </group>;
}

function Axes() {
  return <group>
    <Line points={[[-2.6, 0, 0], [2.6, 0, 0]]} color={C.cyan} lineWidth={1.5} />
    <Line points={[[0, -2.1, 0], [0, 2.1, 0]]} color={C.pink} lineWidth={1.5} />
    <Line points={[[0, 0, -2.2], [0, 0, 2.2]]} color={C.amber} lineWidth={1.5} />
  </group>;
}

function TopicModel({ slug }: { slug: string }) {
  const cloud = useMemo(() => Array.from({ length: 72 }, (_, i) => {
    const a = i * 2.399;
    const r = 0.35 + (i % 9) * 0.12;
    const group = i % 3;
    const centers: [number, number, number][] = [[-1.25, -0.65, -0.55], [1.15, 0.7, 0.55], [0, 1.25, -0.25]];
    const center = centers[group];
    return [center[0] + Math.cos(a) * r, center[1] + Math.sin(a) * r, center[2] + Math.sin(a * 0.7) * r] as [number, number, number];
  }), []);

  switch (slug) {
    case "intro-ml":
      return <MotionGroup><mesh><icosahedronGeometry args={[0.62, 2]} /><meshStandardMaterial color={C.blue} metalness={0.5} roughness={0.2} wireframe /></mesh><Ring radius={1.15} color={C.cyan} speed={0.45} /><Ring radius={1.55} color={C.violet} rotation={[0.7, 0.4, 0.3]} speed={-0.3} />{[[1.2,0,0],[-1.2,0,0],[0,1.2,0],[0,-1.2,0],[0,0,1.2],[0,0,-1.2]].map((p,i)=><PulseOrb key={i} position={p as [number,number,number]} color={[C.cyan,C.pink,C.amber][i%3]} size={0.1} phase={i} />)}</MotionGroup>;
    case "math-foundations":
      return <MotionGroup speed={0.1}><mesh rotation={[0.35,0.45,0.2]}><boxGeometry args={[2.5,2.5,2.5]} /><meshStandardMaterial color={C.violet} wireframe transparent opacity={0.7} /></mesh><Axes /><Line points={[[0,0,0],[1.7,1.35,1.45]]} color={C.amber} lineWidth={4} /><PulseOrb position={[1.7,1.35,1.45]} color={C.amber} size={0.13} /></MotionGroup>;
    case "data-representation":
      return <MotionGroup speed={0.08}>{Array.from({length:6},(_,x)=>Array.from({length:5},(_,y)=>Array.from({length:3},(_,z)=>{const v=(x*7+y*3+z*5)%9;return <mesh key={x+"-"+y+"-"+z} position={[(x-2.5)*0.43,(y-2)*0.43,(z-1)*0.43]}><boxGeometry args={[0.34,0.34,0.34]} /><meshStandardMaterial color={[C.blue,C.cyan,C.violet,C.pink][v%4]} emissive={[C.blue,C.cyan,C.violet,C.pink][v%4]} emissiveIntensity={0.15+v*0.025} /></mesh>})))}</MotionGroup>;
    case "scikit-learn":
      return <MotionGroup speed={0.05}>{[[-1.8,0,0],[-0.6,0,0],[0.6,0,0],[1.8,0,0]].map((p,i)=><group key={i} position={p as [number,number,number]}><mesh><boxGeometry args={[0.75,1.05,0.75]} /><meshStandardMaterial color={[C.cyan,C.blue,C.violet,C.mint][i]} metalness={0.3} roughness={0.3} /></mesh><PulseOrb position={[0,0.72,0]} color={C.white} size={0.08} phase={i} /></group>)}{[-1.2,0,1.2].map((x,i)=><Line key={i} points={[[x-0.6,0,0],[x+0.6,0,0]]} color={C.amber} lineWidth={2.5} />)}</MotionGroup>;
    case "data-acquisition":
      return <MotionGroup speed={0.24}><mesh><sphereGeometry args={[1.15,32,32]} /><meshStandardMaterial color={C.blue} wireframe transparent opacity={0.5} /></mesh><Ring radius={1.35} color={C.cyan} speed={0.6} /><Ring radius={1.55} color={C.pink} rotation={[0.4,0.8,0.2]} speed={-0.4} />{Array.from({length:18},(_,i)=>{const a=i*2.4;return <PulseOrb key={i} position={[Math.cos(a)*1.2,Math.sin(a*1.7)*0.9,Math.sin(a)*1.2]} color={i%2?C.cyan:C.amber} size={0.055} phase={i} />})}</MotionGroup>;
    case "wrangling-preprocessing":
      return <MotionGroup speed={0.06}><DotField points={Array.from({length:35},(_,i)=>[(i%7-3)*0.35,Math.sin(i*2.1)*0.75,(Math.floor(i/7)-2)*0.38] as [number,number,number])} color={C.pink} size={0.065} /><Line points={[[-1.4,-1.2,0],[1.4,-1.2,0]]} color={C.cyan} lineWidth={2} />{Array.from({length:5},(_,i)=><PulseOrb key={i} position={[1.1,(i-2)*0.4,0.2]} color={C.mint} size={0.075} phase={i} />)}</MotionGroup>;
    case "feature-engineering":
      return <MotionGroup speed={0.08}><Axes />{Array.from({length:28},(_,i)=>{const x=(i-14)*0.13;return <PulseOrb key={i} position={[x,0.48*Math.sin(x*1.8)+0.16*x*x,0.35*Math.cos(x*1.1)]} color={C.violet} size={0.045} phase={i*0.2} />})}<Line points={Array.from({length:35},(_,i)=>{const x=(i-17)*0.1;return [x,0.48*Math.sin(x*1.8)+0.16*x*x,0.35*Math.cos(x*1.1)] as [number,number,number]})} color={C.cyan} lineWidth={2.5} /></MotionGroup>;
    case "training-validation":
      return <MotionGroup speed={0.04}>{[-1.25,0,1.25].map((x,i)=><group key={i} position={[x,0,0]}><mesh><boxGeometry args={[0.95,1.65,1.1]} /><meshStandardMaterial color={[C.blue,C.violet,C.mint][i]} transparent opacity={0.23} wireframe /></mesh>{Array.from({length:8},(_,j)=><PulseOrb key={j} position={[(j%2-0.5)*0.48,(Math.floor(j/2)-1.5)*0.35,0.25]} color={[C.cyan,C.pink,C.amber][i]} size={0.055} phase={j+i} />)}</group>)}</MotionGroup>;
    case "knn":
      return <MotionGroup speed={0.06}><DotField points={cloud.slice(0,24)} color={C.cyan} /><DotField points={cloud.slice(24,48)} color={C.pink} /><DotField points={cloud.slice(48)} color={C.amber} /><PulseOrb position={[0.1,0.05,0.1]} color={C.white} size={0.16} />{[cloud[3],cloud[17],cloud[28],cloud[39],cloud[60]].map((p,i)=><Line key={i} points={[[0.1,0.05,0.1],p]} color={C.white} transparent opacity={0.55} lineWidth={1.3} />)}<Ring radius={0.82} color={C.violet} rotation={[0.5,0.2,0]} speed={0.18} /></MotionGroup>;
    case "naive-bayes":
      return <MotionGroup speed={0.05}>{[-0.75,0,0.75].map((x,i)=><group key={i} position={[x,0,0]}><mesh scale={[0.52,1.05,0.52]}><sphereGeometry args={[1,24,24]} /><meshStandardMaterial color={[C.cyan,C.pink,C.violet][i]} transparent opacity={0.35} wireframe /></mesh><PulseOrb position={[0,0,0]} color={[C.cyan,C.pink,C.violet][i]} size={0.09} phase={i} /></group>)}<Line points={[[-2,-1.25,0],[2,-1.25,0]]} color={C.amber} lineWidth={1.5} /></MotionGroup>;
    case "linear-regression":
      return <MotionGroup speed={0.04}><mesh rotation={[-0.32,0.2,0.1]} position={[0,0,0]}><planeGeometry args={[3.8,3.8,18,18]} /><meshStandardMaterial color={C.blue} wireframe transparent opacity={0.8} side={2} /></mesh><DotField points={Array.from({length:28},(_,i)=>{const x=(i%7-3)*0.42;const z=(Math.floor(i/7)-1.5)*0.48;return [x,0.35*x+0.22*z+0.15*Math.sin(i*3),z] as [number,number,number]})} color={C.amber} size={0.06} /><Axes /></MotionGroup>;
    case "logistic-regression":
      return <MotionGroup speed={0.06}><mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.7,0]}><planeGeometry args={[4.2,3.4]} /><meshStandardMaterial color={C.blue} transparent opacity={0.12} side={2} /></mesh><Line points={Array.from({length:45},(_,i)=>{const x=(i-22)*0.09;const y=1.5/(1+Math.exp(-2*x))-0.75;return [x,y,0.2*Math.sin(x)] as [number,number,number]})} color={C.cyan} lineWidth={3} /><DotField points={Array.from({length:22},(_,i)=>[(i-11)*0.17,i%2?0.95:-0.95,(i%4-1.5)*0.22] as [number,number,number])} color={C.pink} size={0.055} /></MotionGroup>;
    case "svm":
      return <MotionGroup speed={0.04}><mesh rotation={[0.15,0.1,0.25]}><planeGeometry args={[3.8,3.8,16,16]} /><meshStandardMaterial color={C.violet} wireframe transparent opacity={0.65} side={2} /></mesh><Line points={[[-2,-1.3,0],[2,0.7,0]]} color={C.cyan} lineWidth={2.5} /><Line points={[[-2,-0.7,0],[2,1.3,0]]} color={C.pink} lineWidth={1.5} /><DotField points={cloud.slice(0,22).map(p=>[p[0]-0.45,p[1]-0.2,p[2]] as [number,number,number])} color={C.cyan} /><DotField points={cloud.slice(25,48).map(p=>[p[0]+0.4,p[1]+0.2,p[2]] as [number,number,number])} color={C.amber} />{[[-0.5,-0.05,0],[0.5,0.45,0]].map((p,i)=><PulseOrb key={i} position={p as [number,number,number]} color={C.white} size={0.13} />)}</MotionGroup>;
    case "decision-trees":
      return <MotionGroup speed={0.05}>{[[0,1.35,0],[-1,-0.05,0],[1,-0.05,0],[-1.65,-1.35,0],[-0.55,-1.35,0],[0.55,-1.35,0],[1.65,-1.35,0]].map((p,i)=><group key={i}><PulseOrb position={p as [number,number,number]} color={i===0?C.amber:i<3?C.violet:C.cyan} size={i===0?0.16:0.11} phase={i} /></group>)}{[[[0,1.2,0],[-1,-0.05,0]],[[0,1.2,0],[1,-0.05,0]],[[-1,-0.15,0],[-1.65,-1.25,0]],[[-1,-0.15,0],[-0.55,-1.25,0]],[[1,-0.15,0],[0.55,-1.25,0]],[[1,-0.15,0],[1.65,-1.25,0]]].map((p,i)=><Line key={i} points={p as [number,number,number][]} color={C.blue} lineWidth={2} />)}</MotionGroup>;
    case "random-forests":
      return <MotionGroup speed={0.12}>{[-1.15,0,1.15].map((x,i)=><group key={i} position={[x,0,0]}><Line points={[[0,1.1,0],[-0.42,0.15,0],[0,0.15,0],[0.42,0.15,0],[-0.6,-0.85,0],[0.6,-0.85,0]]} color={[C.cyan,C.violet,C.amber][i]} lineWidth={1.8} /><PulseOrb position={[0,1.1,0]} color={[C.cyan,C.violet,C.amber][i]} size={0.13} phase={i} />{[-0.42,0.42].map((dx,j)=><PulseOrb key={j} position={[dx,-0.85,0]} color={C.white} size={0.07} phase={j+i} />)}</group>)}<Ring radius={2.1} color={C.pink} rotation={[1.3,0.3,0]} speed={-0.18} /></MotionGroup>;
    case "pca":
      return <MotionGroup speed={0.06}><Axes /><Line points={[[0,0,0],[1.9,1.45,0.55]]} color={C.amber} lineWidth={4} /><Line points={[[0,0,0],[-0.55,1.55,1.45]]} color={C.pink} lineWidth={2.5} /><DotField points={Array.from({length:30},(_,i)=>{const t=(i-15)*0.1;return [t*1.15,t*0.82+0.15*Math.sin(i),t*0.35+0.1*Math.cos(i)] as [number,number,number]})} color={C.cyan} size={0.055} /><PulseOrb position={[1.9,1.45,0.55]} color={C.amber} size={0.12} /></MotionGroup>;
    case "manifold-learning":
      return <MotionGroup speed={0.18}>{Array.from({length:180},(_,i)=>{const t=i*0.16;const r=0.18+t*0.035;return <mesh key={i} position={[r*Math.cos(t),t*0.018-1.3,r*Math.sin(t)]}><sphereGeometry args={[0.035,8,8]} /><meshStandardMaterial color={i%3===0?C.pink:C.cyan} emissive={i%3===0?C.pink:C.cyan} emissiveIntensity={0.2} /></mesh>})}<Ring radius={1.75} color={C.violet} rotation={[0.8,0.1,0.2]} speed={0.2} /></MotionGroup>;
    case "k-means":
      return <MotionGroup speed={0.05}><DotField points={cloud.slice(0,24)} color={C.cyan} /><DotField points={cloud.slice(24,48)} color={C.pink} /><DotField points={cloud.slice(48)} color={C.amber} /><PulseOrb position={[-1.25,-0.65,-0.55]} color={C.white} size={0.18} /><PulseOrb position={[1.15,0.7,0.55]} color={C.white} size={0.18} phase={1} /><PulseOrb position={[0,1.25,-0.25]} color={C.white} size={0.18} phase={2} /><Ring radius={0.5} color={C.violet} rotation={[0.5,0.2,0]} speed={0.6} /></MotionGroup>;
    case "face-detection":
      return <MotionGroup speed={0.08}><mesh position={[0,0,0]}><sphereGeometry args={[0.95,32,32]} /><meshStandardMaterial color={C.blue} wireframe transparent opacity={0.45} /></mesh>{[0.32,-0.32].map((y,i)=><mesh key={i} position={[i===0?-0.32:0.32,y,0.72]}><boxGeometry args={[0.36,0.24,0.12]} /><meshStandardMaterial color={C.cyan} wireframe /></mesh>)}<mesh position={[0,-0.58,0.65]}><boxGeometry args={[0.5,0.12,0.12]} /><meshStandardMaterial color={C.pink} wireframe /></mesh><mesh position={[0,0,0]}><boxGeometry args={[2.35,2.5,2.1]} /><meshStandardMaterial color={C.amber} wireframe transparent opacity={0.6} /></mesh><Ring radius={1.65} color={C.cyan} rotation={[0,0,0]} speed={0.45} /></MotionGroup>;
    default:
      return <MotionGroup><mesh><icosahedronGeometry args={[1.15,2]} /><meshStandardMaterial color={C.violet} wireframe /></mesh><Ring radius={1.6} color={C.cyan} /></MotionGroup>;
  }
}

export default function Algorithm3DScene({ slug }: { slug: string; spread?: number }) {
  return <div className="h-full w-full">
    <Canvas camera={{ position: [4.4, 3.2, 5.2], fov: 48 }} dpr={[1, 1.75]}>
      <color attach="background" args={["#111827"]} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.55} />
      <pointLight position={[-4, 2, -3]} color={C.violet} intensity={0.8} />
      <TopicModel slug={slug} />
      <gridHelper args={[8, 16, "#34445C", "#202B3B"]} position={[0, -2.55, 0]} />
      <OrbitControls enableDamping autoRotate autoRotateSpeed={0.45} />
    </Canvas>
  </div>;
}
