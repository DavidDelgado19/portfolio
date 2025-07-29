import { Canvas } from "@react-three/fiber";
import NightScene from "../../canvas/NightScene";
import { useEffect, useState } from "react";
import { EffectComposer } from "@react-three/postprocessing";


export default function ThreeCanvas({ menuOpen }: { menuOpen: boolean }) {
  
    const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 1 })

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            const centerX = window.innerWidth / 2
            const centerY = window.innerHeight / 2

            // Normaliza as coordenadas do ponteiro do rato
            const clientX = (event.clientX - centerX) / centerX
            const clientY = (event.clientY - centerY) / centerY

            setMouseOffset({ x: clientX, y: clientY })
        }

        window.addEventListener("mousemove", handleMouseMove)
        return () => window.removeEventListener("mousemove", handleMouseMove)

    }, [])

    return (
      <Canvas className="absolute inset-0 z-0">
        <color attach="background" args={["#0a0a1f"]} />
        <EffectComposer>
          <NightScene mouseOffset={mouseOffset} menuOpen={menuOpen} />
        </EffectComposer>
      </Canvas>
    );
}
