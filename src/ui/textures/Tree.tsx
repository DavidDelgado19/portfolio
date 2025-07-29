import { useFrame, useLoader } from "@react-three/fiber"
import { useRef, useState } from "react"
import { Mesh, TextureLoader } from "three"


export default function Tree({ mouseOffset }: { mouseOffset: { x: number, y: number } }) {
    
    const texture = useLoader(TextureLoader, './textures/tree.png')
    const meshRef = useRef<Mesh>(null)

    const [parallax, setParallax] = useState({ x: 0, y: 0 })
    
    useFrame(() => {
        const newX = parallax.x + (mouseOffset.x * 1.5 - parallax.x) * 0.25;
        const newY = parallax.y + (mouseOffset.y * 0.5 - parallax.y) * 0.25;
        setParallax({ x: newX, y: newY });
        if (meshRef.current) {
            meshRef.current.position.x = 20 + newX;
            meshRef.current.position.y = -3 + newY;
        }
    });

    return (
        <mesh ref={meshRef} position={[0, -2, -9]}>
            <planeGeometry args={[18, 30]} />
            <meshBasicMaterial 
                map={texture} 
                transparent 
                depthWrite={true} 
                alphaTest={0.01} 
            />
        </mesh>
    )
}