// Firefly.tsx
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState } from "react";
import { Group, PointLight } from "three";

export default function Firefly({ position, mouseOffset }: { position: [number, number, number], mouseOffset: { x: number, y: number } }) {
  const groupRef = useRef<Group>(null);
  const lightRef = useRef<PointLight>(null);
  const flickerOffset = useMemo(() => Math.random() * 10, []);
  const baseY = position[1];

  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    const flicker = 1.5 + Math.sin(time * 18 + flickerOffset) * 1.2 + Math.sin(time * 7 + flickerOffset) * 0.5;

    const depthFactor = 1 + (10 + position[2]) / 10 // de 1 a 3

    const parallaxX = parallax.x + (mouseOffset.x * 2 * depthFactor - parallax.x) * 0.2
    const parallaxY = parallax.y + (mouseOffset.y * 0.7 * depthFactor - parallax.y) * 0.2

    setParallax({ x: parallaxX, y: parallaxY })

    const y = baseY + Math.sin(time * 0.8 + flickerOffset) * 0.4 + parallaxY;
    const x = position[0] + Math.sin(time * 0.5 + flickerOffset) * 0.3 + parallaxX;

    if (groupRef.current) {
      groupRef.current.position.set(x, y, position[2]);
    }
    if (lightRef.current) {
      lightRef.current.intensity = Math.max(0, flicker);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <pointLight
        ref={lightRef}
        color='#ffcc00'
        intensity={8}
        distance={2}
      />
      <mesh>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#fffbe6" toneMapped={false} />
      </mesh>
    </group>
  );
}
