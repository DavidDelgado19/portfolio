import { Stars } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { Vector3 } from "three";
import Firefly from "../ui/textures/Firefly";
import ShootingStar from "../ui/textures/ShootingStar";
import { Bloom, Noise } from "@react-three/postprocessing";
import CityBackground from "../ui/layers/CityBackground";
import FieldsBackground from "../ui/layers/FieldsBackground";
import Girl from "../ui/textures/Girl";
import Moon from "../ui/textures/Moon";
import Tree from "../ui/textures/Tree";
import CloudsBackground from "../ui/layers/CloudsBackground";
import MountainsBackground from "../ui/layers/MountainsBackground";
import HotAirBalloon from "../ui/textures/HotAirBalloon";
import { useFrame, useThree } from "@react-three/fiber";

type Coords = {
    x: number;
    y: number;
}

export default function NightScene({ mouseOffset, menuOpen } : { mouseOffset: Coords, menuOpen: boolean }) {

    const [showShootingStar, setShowShootingStar] = useState(false)

    const camera = useThree((state) => state.camera)
    const targetZ = menuOpen ? 5 : 7
    const zRef = useRef(camera.position.z)

    useFrame(() => {
        zRef.current += (targetZ - zRef.current) * 0.1
        camera.position.z = zRef.current
        camera.updateProjectionMatrix()
    })
    
    useEffect(() => {
        zRef.current = camera.position.z
    }, [])

    const fireflyPositions = useRef<Vector3[]>(
        Array.from({ length: 20 }).map(() => 
            new Vector3(
                (Math.random() - 0.5) * 40, // entre -20 e 20
                (Math.random() - 0.5) * 10 - 5, 
                (Math.random() - 0.5) * 10 - 5, // entre -10 e 0 (profundidade)
            )
        )
    )

    const handleStarFinish = () => {
        setShowShootingStar(false)
        setTimeout(() => {
            setShowShootingStar(true)
        }, 1500 + Math.random() * 2000) // tempo entre estrelas
    }

    return (
        <>
            <color attach="background" args={["#0a0a1f"]} />
            <ambientLight intensity={0.2} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <fog attach="fog" args={["#0a0a1f", 10, 50]} />
            
            <ShootingStar onFinish={handleStarFinish} />

            <Stars 
                radius={100} 
                depth={60} 
                count={1200} 
                factor={4} 
                saturation={0} 
                fade
            />

            <Moon mouseOffset={mouseOffset} />

            <MountainsBackground mouseOffset={mouseOffset} />

            <CityBackground mouseOffset={mouseOffset} />

            <FieldsBackground mouseOffset={mouseOffset} />

            <Tree mouseOffset={mouseOffset} />

            <Girl mouseOffset={mouseOffset} />

            <HotAirBalloon mouseOffset={mouseOffset} />

            {Array.from({ length: 20 }).map((_, idx) =>
                <Firefly 
                    key={idx}
                    mouseOffset={mouseOffset}
                    position={fireflyPositions.current[idx].toArray() as [number, number, number]}
                />
            )}

            <CloudsBackground mouseOffset={mouseOffset} />

            <Bloom
                intensity={2}
                width={200}
                height={200}
                kernelSize={5}
                luminanceThreshold={0}
                luminanceSmoothing={0.05}
            />

            <Noise opacity={0.01} />
        </>
    )
}