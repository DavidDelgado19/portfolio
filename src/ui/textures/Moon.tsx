import { useFrame, useLoader } from "@react-three/fiber"
import { useRef, useState } from "react"
import { Mesh, TextureLoader } from "three"


export default function Moon({ mouseOffset }: { mouseOffset: { x: number, y: number } }) {
    
    const texture = useLoader(TextureLoader, './textures/moon.png')
    const meshRef = useRef<Mesh>(null)

    const [parallax, setParallax] = useState({ x: 0, y: 0 })
    
    useFrame(() => {
        setParallax(prev => ({
            x: prev.x + (mouseOffset.x * 0.2 - prev.x) * 0.25,
            y: prev.y + (mouseOffset.y * 0.05 - prev.y) * 0.25,
        }))
        if(meshRef.current) {
            meshRef.current.position.x = 22 + parallax.x
            meshRef.current.position.y = 9 + parallax.y
        }
    })

    return (
        <mesh ref={meshRef} position={[0, -2, -15]}>
            <planeGeometry args={[8, 8]} />
            <meshBasicMaterial 
                map={texture} 
                transparent 
                depthWrite={true} 
                alphaTest={0.01} 
            />
        </mesh>
    )
}