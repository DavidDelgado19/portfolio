import { useFrame, useLoader } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Mesh, TextureLoader } from "three";

type Coords = {
    x: number;
    y: number;
}

export default function MountainsBackground({ mouseOffset }: { mouseOffset: Coords }) {
    const texture = useLoader(TextureLoader, '/textures/mountains.png')
    const meshRef = useRef<Mesh>(null);

    const [parallax, setParallax] = useState({ x: 0, y: 0 })

    useFrame(() => {
        setParallax(prev => ({
            x: prev.x + (mouseOffset.x * 0.15 - prev.x) * 0.25,
            y: prev.y + (mouseOffset.y * 0.05 - prev.y) * 0.25,
        }))
        if(meshRef.current) {
            meshRef.current.position.x = parallax.x
            meshRef.current.position.y = -1 + parallax.y
        }
    })

    return (
        <mesh ref={meshRef} position={[0, -2, -10]}>
            <planeGeometry args={[55, 28]} />
            <meshBasicMaterial 
                map={texture} 
                color="#111424"
                transparent 
                depthWrite={true} 
                alphaTest={0.01} 
            />
        </mesh>
    )
}