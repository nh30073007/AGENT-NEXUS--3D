"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
export default function HologramAgent({ position, color, label, active }: { position: [number, number, number]; color: string; label: string; active: boolean }) {
 const group = useRef<THREE.Group>(null);
 useFrame(({ clock }) => { if (group.current) group.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.6) * 0.045; });
 return <group position={position}><mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.78,0]}><ringGeometry args={[0.55,0.67,48]}/><meshBasicMaterial color={color} transparent opacity={active ? .9 : .45}/></mesh><mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.79,0]}><circleGeometry args={[0.54,48]}/><meshBasicMaterial color={color} transparent opacity={.09}/></mesh><Float speed={1.4} floatIntensity={0.12}><group ref={group}><mesh position={[0,0.12,0]}><capsuleGeometry args={[0.19,0.48,5,8]}/><meshBasicMaterial color={color} wireframe transparent opacity={0.85}/></mesh><mesh position={[0,0.58,0]}><sphereGeometry args={[0.16,12,10]}/><meshBasicMaterial color={color} wireframe transparent opacity={0.95}/></mesh><mesh position={[-0.25,0.12,0]} rotation={[0,0,-0.3]}><capsuleGeometry args={[0.055,0.42,4,6]}/><meshBasicMaterial color={color} wireframe/></mesh><mesh position={[0.25,0.12,0]} rotation={[0,0,0.3]}><capsuleGeometry args={[0.055,0.42,4,6]}/><meshBasicMaterial color={color} wireframe/></mesh><mesh position={[-0.11,-0.48,0]} rotation={[0,0,-0.08]}><capsuleGeometry args={[0.065,0.45,4,6]}/><meshBasicMaterial color={color} wireframe/></mesh><mesh position={[0.11,-0.48,0]} rotation={[0,0,0.08]}><capsuleGeometry args={[0.065,0.45,4,6]}/><meshBasicMaterial color={color} wireframe/></mesh></group></Float><Text position={[0,-0.98,0]} fontSize={0.13} color={color} anchorX="center">{label}</Text></group>
}
