import { useFrame } from "@react-three/fiber"
import { useRef, useState } from "react"
import * as THREE from "three"
import Floor from "./Floor"
import Desk from "./Desk"
import Chair from "./Chair"
import Computer from "./Computer"
import Monitor from "./Monitor"
import Keyboard from "./KeyBoard"
import Mouse from "./Mouse"
import Speaker from "./Speaker"
import LightDesk from "./LightDesk"
import Houseplant from "./Houseplant"
import Lamp from "./Lamp"
import FlowerPot from "./FlowerPot"
import Mug from "./Mug"

export default function DeskSetup({ autoRotate }: { autoRotate: boolean }) {
    
    const groupRef = useRef<THREE.Group>(null)
    const [direction, setDirection] = useState(1)
    
    /*useFrame(() => {
        if(!groupRef.current || !autoRotate) return
    
        const maxRotation = -1 * Math.PI / 6
        const minRotation = -5 * Math.PI / 6 

        console.log(groupRef.current.rotation.y, minRotation, maxRotation)
    
        groupRef.current.rotation.y += 0.001 * direction
    
        if(groupRef.current.rotation.y > maxRotation) {
            setDirection(-1)
        } else if(groupRef.current.rotation.y < minRotation) {
            setDirection(1)
        }
    })*/
    
    return (
        <group ref={groupRef}>
            <Floor position={[0, -0.8, 2.5]} scale={5} />
            <Desk position={[-0.3, -0.3, 0]} scale={1.5} />
            <Chair position={[0.6, -0.25, 0.2]} scale={1.8} rotation={[0, -Math.PI / 2, 0]} />
            <Computer position={[-0.3, 1.63, -1.05]} scale={0.5} rotation={[0, Math.PI, 0]} />
            <Monitor position={[-0.6, 1.1, 0.25]} scale={0.015} rotation={[0, Math.PI, 0]} />
            <Keyboard position={[0, 1.1, 0.25]} scale={0.003} rotation={[0, Math.PI / 2, 0]} />
            <Mouse position={[0, 1.15, -0.55]} scale={1.5} rotation={[0, -Math.PI / 2, 0]} />
            <Speaker position={[-0.7, 1.1, -0.45]} scale={0.7} rotation={[0, Math.PI / 2, 0]} />
            <Speaker position={[-0.7, 1.1, 0.95]} scale={0.7} rotation={[0, Math.PI / 2, 0]} />
            <LightDesk position={[-0.4, 1.1, 1.25]} scale={1.2} rotation={[0, 2 * Math.PI / 3, 0]} />
            <pointLight
                position={[-0.2, 1.6, 1.1]}
                intensity={1}
                distance={5}
                color="#ffffaa"
            />
            <Houseplant position={[0.8, 1.1, -1.25]} scale={1} rotation={[0, 2 * Math.PI / 3, 0]} />
            <Lamp position={[-1.6, -0.3, -1.95]} scale={3} rotation={[0, 2 * Math.PI / 3, 0]} />
            <FlowerPot position={[1.6, 0.7, 1.8]} scale={1} rotation={[0, 2 * Math.PI / 3, 0]} />
            <Mug position={[0.6, 1.1, -0.85]} scale={0.004} rotation={[0, 0, 0]} />
            <pointLight
                position={[-1.4, 2, -1.85]}
                intensity={20}
                distance={8}
                color="#ffffaa"
            />
        </group>
    )
}