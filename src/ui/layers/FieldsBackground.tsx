import { useFrame, useLoader } from "@react-three/fiber"
import { useRef, useState, useEffect } from "react"
import { TextureLoader, PlaneGeometry } from "three"
import * as THREE from "three"

export default function FieldsBackground({ mouseOffset }: { mouseOffset: { x: number, y: number } }) {
    const texture = useLoader(TextureLoader, './textures/grass2.png')
    const firstLayerRef = useRef<THREE.Mesh>(null)
    const secondLayerRef = useRef<THREE.Mesh>(null)
    const firstGeomRef = useRef<PlaneGeometry>(null)
    const secondGeomRef = useRef<PlaneGeometry>(null)

    // Guardar posições Y originais dos vértices
    const originalY1 = useRef<Float32Array | null>(null)
    const originalY2 = useRef<Float32Array | null>(null)

    const [parallax, setParallax] = useState({ x: 0, y: 0 })

    // Guardar posições originais ao montar
    useEffect(() => {
        if (firstGeomRef.current && !originalY1.current) {
            const pos = firstGeomRef.current.attributes.position;
            originalY1.current = new Float32Array(pos.count);
            for (let i = 0; i < pos.count; i++) {
                originalY1.current[i] = pos.getY(i);
            }
        }
        if (secondGeomRef.current && !originalY2.current) {
            const pos = secondGeomRef.current.attributes.position;
            originalY2.current = new Float32Array(pos.count);
            for (let i = 0; i < pos.count; i++) {
                originalY2.current[i] = pos.getY(i);
            }
        }
    }, []);

    useFrame((state) => {
        const newX = parallax.x + (mouseOffset.x * 1.5 - parallax.x) * 0.25
        const newY = parallax.y + (mouseOffset.y * 0.5 - parallax.y) * 0.25
        setParallax({ x: newX, y: newY })

        if (firstLayerRef.current) {
            firstLayerRef.current.position.x = newX
            firstLayerRef.current.position.y = -5.2 + newY
        }
        if (secondLayerRef.current) {
            secondLayerRef.current.position.x = newX
            secondLayerRef.current.position.y = -5.8 + newY
        }

        // Ondulação no primeiro plano
        if (firstGeomRef.current && originalY1.current) {
            const time = state.clock.getElapsedTime();
            const pos = firstGeomRef.current.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                const y0 = originalY1.current[i];
                // Onda suave, mais intensa no topo do plano
                const normY = (y0 + 12.5) / 25; // para plano de altura 25
                const factor = Math.pow(normY, 1.5);
                const wave = Math.sin(x * 1.2 + time * 1.5) * factor * 0.12;
                pos.setY(i, y0 + wave);
            }
            pos.needsUpdate = true;
            firstGeomRef.current.computeVertexNormals();
        }
        // Ondulação no segundo plano (podes variar o tempo/factor para dar mais naturalidade)
        if (secondGeomRef.current && originalY2.current) {
            const time = state.clock.getElapsedTime();
            const pos = secondGeomRef.current.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                const y0 = originalY2.current[i];
                const normY = (y0 + 12.5) / 25;
                const factor = Math.pow(normY, 1.5);
                const wave = Math.sin(x * 1.1 + time * 1.2 + 1.5) * factor * 0.09;
                pos.setY(i, y0 + wave);
            }
            pos.needsUpdate = true;
            secondGeomRef.current.computeVertexNormals();
        }
    })

    return (
        <>
            <mesh ref={firstLayerRef} position={[0, -5, -10]}>
                <planeGeometry ref={firstGeomRef} args={[58, 27, 48, 24]} />
                <meshBasicMaterial 
                    map={texture} 
                    transparent 
                    depthWrite={true} 
                    alphaTest={0.01} 
                />
            </mesh>
            <mesh ref={secondLayerRef} position={[0, -7, -8]}>
                <planeGeometry ref={secondGeomRef} args={[52, 25, 48, 24]} />
                <meshBasicMaterial 
                    map={texture} 
                    transparent 
                    depthWrite={true} 
                    alphaTest={0.01} 
                />
            </mesh>
        </>
    )
}