
"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  Stars,
} from "@react-three/drei";

import IsometricStage from "./IsometricStage";

interface ArenaCanvasProps {
  active: boolean;
}

export default function ArenaCanvas({
  active,
}: ArenaCanvasProps) {
  return (
    <div className="arena-canvas">
      <Canvas
        dpr={[1, 1.5]}
        camera={{
          position: [5.8, 5.1, 6.4],
          fov: 37,
        }}
        gl={{
          antialias: false,
          powerPreference: "low-power",
          alpha: true,
        }}
        frameloop="always"
      >
        <color
          attach="background"
          args={["#0b101a"]}
        />

        <ambientLight intensity={1.15} />

        <pointLight
          position={[-3, 4, 2]}
          color="#3abde8"
          intensity={16}
          distance={9}
        />

        <pointLight
          position={[3, 3, -1]}
          color="#fb7185"
          intensity={12}
          distance={8}
        />

        <IsometricStage active={active} />

        <Stars
          radius={18}
          depth={2}
          count={180}
          factor={1.1}
          fade
          speed={0.15}
        />

        <Environment preset="city" />

        <OrbitControls
          enablePan={false}
          minDistance={7}
          maxDistance={11}
          minPolarAngle={0.55}
          maxPolarAngle={1.35}
        />
      </Canvas>
    </div>
  );
}
