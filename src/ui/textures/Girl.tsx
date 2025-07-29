import { useFrame, useLoader } from "@react-three/fiber";
import { useRef, useEffect, useState } from "react";
import { Mesh, TextureLoader, PlaneGeometry } from "three";

type Coords = {
  x: number;
  y: number;
};

export default function Girl({ mouseOffset }: { mouseOffset: Coords }) {
  const texture = useLoader(TextureLoader, "/textures/girl.png");
  const meshRef = useRef<Mesh>(null);
  const geomRef = useRef<PlaneGeometry>(null);

  // Guarda as posições Y originais dos vértices
  const originalY = useRef<Float32Array | null>(null);

  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (geomRef.current && !originalY.current) {
      const pos = geomRef.current.attributes.position;
      originalY.current = new Float32Array(pos.count);
      for (let i = 0; i < pos.count; i++) {
        originalY.current[i] = pos.getY(i);
      }
    }
  }, []);

  useFrame((state) => {
    
    setParallax(prev => ({
        x: prev.x + (mouseOffset.x * 1.5 - prev.x) * 0.25,
        y: prev.y + (mouseOffset.y * 0.5 - prev.y) * 0.25,
    }))
    if (meshRef.current) {
      meshRef.current.position.x = -19 + parallax.x;
      meshRef.current.position.y = -5.5 + parallax.y;
    }
    // Efeito de onda nos vértices (em Y)
    if (geomRef.current && originalY.current) {
      const time = state.clock.getElapsedTime();
      const pos = geomRef.current.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y0 = originalY.current[i];
        // Normaliza Y: -7.5 (baixo) -> 0, +7.5 (topo) -> 1
        const normY = (y0 + 7.5) / 15;
        // Fator de onda: mais forte no topo, quase nulo em baixo
        const factor = Math.pow(normY, 2);
        const wave = Math.sin(x * 2 + time * 2) * factor * 0.1; // onda suave
        pos.setY(i, y0 + wave);
      }
      pos.needsUpdate = true;
      geomRef.current.computeVertexNormals();
    }
  });

  return (
    <mesh ref={meshRef} position={[-10, -5, -9]}>
      <planeGeometry ref={geomRef} args={[15, 15, 32, 32]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite
        alphaTest={0.01}
      />
    </mesh>
  );
}