"use client";
import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { AxesLabelled } from "@/components/shared/Scene3D";
function Cloud({slug,spread}:{slug:string;spread:number}){
 const data=useMemo(()=>Array.from({length:90},(_,i)=>{const g=i%3;const angle=i*2.399;const r=.35+(i%11)*.09;const centers=slug==="k-means"?[[-1.5,-.8,-.7],[1.4,.7,.8],[0,1.8,-.3]]:[[-1.2,-.8,-.5],[1.3,.8,.6],[0,1.6,-.2]];const c=centers[g];return {p:[c[0]+Math.cos(angle)*r*spread,c[1]+Math.sin(angle)*r*spread,c[2]+Math.sin(angle*.7)*r*spread],g};}),[slug,spread]);
 const colors=["#E8754A","#F2B36D","#D98062"];
 return <group>{data.map((d,i)=><mesh key={i} position={d.p as [number,number,number]}><sphereGeometry args={[.055,10,10]}/><meshStandardMaterial color={colors[d.g]} roughness={.4} metalness={.15}/></mesh>)}{(["linear-regression","logistic-regression","svm","decision-trees","random-forests"].includes(slug))&&<mesh position={[0,0,0]} rotation={[-.35,.15,.1]}><planeGeometry args={[4.4,4.4,16,16]}/><meshStandardMaterial color="#F2B36D" transparent opacity={.16} wireframe side={2}/></mesh>}<AxesLabelled size={2.5} labels={["Feature X","Feature Y","Score / depth"] as [string,string,string]}/></group>;
}
export default function Algorithm3DScene({slug,spread}:{slug:string;spread:number}){
 return <div className="h-full w-full"><Canvas camera={{position:[4.4,3.2,5.2],fov:48}} dpr={[1,1.75]}><color attach="background" args={["#171311"]}/><ambientLight intensity={.85}/><directionalLight position={[4,6,5]} intensity={1.4}/><Cloud slug={slug} spread={spread}/><gridHelper args={[8,16,"#604537","#30251F"]} position={[0,-2.55,0]}/><OrbitControls enableDamping/></Canvas></div>;
}
