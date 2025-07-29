import { useFrame, useLoader } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Mesh, TextureLoader } from "three";

type Coords = {
    x: number;
    y: number;
}

export default function CityBackground({ mouseOffset }: { mouseOffset: Coords }) {
    const texture = useLoader(TextureLoader, '/textures/city.png')
    const meshRef = useRef<Mesh>(null);

    const [parallax, setParallax] = useState({ x: 0, y: 0 })

    useFrame(() => {
        setParallax(prev => ({
            x: prev.x + (mouseOffset.x * 0.25 - prev.x) * 0.25,
            y: prev.y + (mouseOffset.y * 0.12 - prev.y) * 0.25,
        }))
        if(meshRef.current) {
            meshRef.current.position.x = parallax.x
            meshRef.current.position.y = 2 + parallax.y
        }
    })

    return (
        <mesh ref={meshRef} position={[0, -2, -10]}>
            <planeGeometry args={[56, 29]} />
            <meshBasicMaterial 
                map={texture} 
                color="#aaaaaa"
                transparent 
                depthWrite={true} 
                alphaTest={0.01} 
            />
        </mesh>
    )
}