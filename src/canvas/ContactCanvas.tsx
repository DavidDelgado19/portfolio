import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, DepthOfField, Bloom, Noise } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import { Html } from "@react-three/drei";

export default function ContactScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
      <color attach="background" args={["#0d0b1f"]} />
      <ambientLight intensity={0.4} color="#b3aaff" />
      <pointLight position={[5, 5, 5]} intensity={1} color="#a88fff" />

      {/* Partículas de pó */}
      <FloatingDust count={150} />

      {/* Bolhas grandes */}
      <FloatingBubbles />

      {<VideoBackground src="/assets/videos/medium-vecteezy_abstract-ang-blurry-dual-color-gradient-background-with_4444664_medium.mp4" />}

      {/* Efeitos de pós-processamento */}
      {/*<EffectComposer>
        {<DepthOfField
          focusDistance={0.015}
          focalLength={0.02}
          bokehScale={4}
        />
        <Bloom intensity={0.8} luminanceThreshold={0.1} luminanceSmoothing={0.9} />}
        <Noise opacity={0.02} />
      </EffectComposer>*/}
    </Canvas>
  );
}

function FloatingDust({ count = 300 }) {
  const mesh = useRef<THREE.Points>(null);

  // Geração de posições aleatórias
  const { positions } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
      size[i] = Math.random() * 0.05 + 0.01;
    }
    return { positions: pos, sizes: size };
  }, [count]);

  useFrame(_ => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.0005;
      mesh.current.rotation.x += 0.0002;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        transparent
        opacity={1}
        color="#c5b3ff"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Bubble({ position, scale, iconSrc, iconAlt, link }: { position: [number, number, number]; scale: number; iconSrc?: string; iconAlt?: string, link?: string }) {
  const [hovered, setHovered] = useState<boolean>(false)
  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if(groupRef.current && iconSrc) {
      const target = hovered ? scale * 1.1 : scale
      groupRef.current.scale.lerp(
        new THREE.Vector3(target, target, target),
        0.15
      )
    }
  })
    
  return (
    <group 
      ref={groupRef}
      position={position} 
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={() => (link && window.open(link, "_blank"))}
    >
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial
          transmission={1}
          thickness={0.25}
          roughness={0}
          metalness={0}
          clearcoat={0.5}
          clearcoatRoughness={0}
          ior={1.33}
          color="#fff"
          emissive={iconSrc ? "#a2aae0" : "#b7beed"}
          emissiveIntensity={0.4}
          opacity={1}
          transparent
          envMapIntensity={1}
        />
      </mesh>
      {iconSrc && (
        <Html
          transform
          position={[0, 0, 1.01]}
          style={{
            width: `${scale * 2}rem`,
            height: `${scale * 2}rem`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'auto',
            background: 'yellow',
          }}
        >
          <img
            src={iconSrc}
            alt={iconAlt || 'Icon'}
            style={{
              width: '80%',
              height: '80%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </Html>
      )}
    </group>
  )
}

function FloatingBubbles() {
  const group = useRef<THREE.Group>(null);

  const bubbles: { position: [number, number, number]; scale: number; iconSrc?: string; iconAlt?: string, link?: string }[] = [
    { position: [-0.6, 0.3, 0], scale: 0.55, iconSrc: "/assets/icons/linkedin-white.svg", iconAlt: "LinkedIn", link: "https://www.google.com" },
    { position: [-2, -0.5, 0], scale: 0.5, iconSrc: "/assets/icons/github-white.svg", iconAlt: "GitHub", link: "https://www.google.com" },
    { position: [0, -1, 0], scale: 0.45, iconSrc: "/assets/icons/x-white.svg", iconAlt: "X/Twitter", link: "https://www.google.com" },
    { position: [-2.5, 1, 0], scale: 0.4, iconSrc: "/assets/icons/email.svg", iconAlt: "Email", link: "https://www.google.com" },
    { position: [-4.5, 3.5, -5], scale: 0.7 },
    { position: [-4.5, -3, -5], scale: 0.6 },
    { position: [0, 0, -5], scale: 0.8 },
    { position: [-1, 3.2, -5], scale: 1 },
    { position: [-8, -3.5, -5], scale: 0.5 },
    { position: [-8.5, 0, -5], scale: 0.5 },
  ];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    group.current?.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      mesh.position.x += Math.sin(t + i) * 0.001;
      mesh.position.y += Math.cos(t + i * 1.2) * 0.001;
    });
  });

  return (
    <group ref={group}>
      {bubbles.map((b, i) => (
        <Bubble key={`h-${i}`} {...b} />
      ))}
    </group>
  );
}

function VideoBackground({ src } : { src: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  useEffect(() => {
    const video = document.createElement("video");
    video.src = src;
    video.loop = true;
    video.muted = true;
    video.play();

    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.format = THREE.RGBAFormat;

    if (meshRef.current) {
      (meshRef.current.material as THREE.MeshBasicMaterial).map = texture;
      (meshRef.current.material as THREE.MeshBasicMaterial).needsUpdate = true;
    }
  }, [src]);

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
      <meshBasicMaterial
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </mesh>
  );
}
