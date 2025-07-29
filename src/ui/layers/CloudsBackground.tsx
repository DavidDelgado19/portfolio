import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import { Cloud, Clouds } from "@react-three/drei";

type Coords = { x: number; y: number; };

export default function CloudsBackground({ mouseOffset }: { mouseOffset: Coords }) {
  const groupRef = useRef<Group>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useFrame(() => {
    setParallax(prev => ({
      x: prev.x + (mouseOffset.x * 0.7 - prev.x) * 0.18, // Parallax mais forte que a cidade
      y: prev.y + (mouseOffset.y * 0.3 - prev.y) * 0.18,
    }));
    if (groupRef.current) {
      groupRef.current.position.x = parallax.x;
      groupRef.current.position.y = 2 + parallax.y;
    }
  });

  return (
    <group ref={groupRef}>
        <Clouds>
            <Cloud
                seed={101}
                position={[-18, 5, -12]}
                scale={[1.5,1.2,1.2]}
                color="#b0c4de"
                speed={0.05}
                segments={40}
                opacity={0.03}
                growth={3}
                fade={100}
            />
            <Cloud
                seed={123}
                position={[-3, 9, -12]}
                volume={6}
                color="#b0c4de"
                speed={0.1}
                segments={40}
                opacity={0.05}
                growth={4}
                fade={100}
            />
            <Cloud
                seed={456}
                position={[4, 3, -12]}
                scale={[1.5,1.2,1.2]}
                color="#b0c4de"
                speed={0.05}
                segments={40}
                opacity={0.05}
                growth={2}
                fade={100}
            />
            <Cloud
                seed={789}
                position={[20, 10, -12]}
                scale={[1.4,1.2,1.2]}
                color="#b0c4de"
                speed={0.1}
                segments={40}
                opacity={0.2}
                growth={8}
                fade={100}
            />
        </Clouds>
    </group>
  );
}