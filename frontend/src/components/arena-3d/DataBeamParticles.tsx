"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
export default function DataBeamParticles({ active }: { active: boolean }) {
 const ref = useRef<THREE.Points>(null); const count = 42;
 const positions = useMemo(() => new Float32Array(count * 3), []);
 useFrame(({ clock }) => { for (let i=0;i<count;i++) { const t = ((i/count + clock.elapsedTime * (active ? .42 : .08)) % 1); positions[i*3] = -1.45 + t*2.9; positions[i*3+1] = .62 + Math.sin(t*Math.PI)*.22 + Math.sin(clock.elapsedTime*2+i)*.035; positions[i*3+2] = Math.sin(t*Math.PI)*.12; } if(ref.current){ref.current.geometry.attributes.position.needsUpdate=true;} });
 return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#72eaff" size={active ? .055 : .025} transparent opacity={active ? .9 : .3} sizeAttenuation/></points>;
}
