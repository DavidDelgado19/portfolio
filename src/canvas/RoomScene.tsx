import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, OrthographicCamera } from "@react-three/drei";
import DeskSetup from "../ui/models/DeskSetup";
import { Suspense, useEffect, useState } from "react";
import CanvasLoader from "../ui/components/CanvasLoader";

export default function RoomScene() {

    const [autoRotate, setAutoRotate] = useState<boolean>(true)

    return (
        <Canvas>
            <Suspense fallback={<CanvasLoader />}>
                <OrthographicCamera makeDefault position={[0, 3, 5]} />
                <CameraZoomIn from={20} to={70} speed={0.06} />

                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 10, 5]} intensity={1} />
                
                <DeskSetup autoRotate={autoRotate} />

                <OrbitControls 
                    rotateSpeed={0.2}
                    autoRotate={autoRotate}
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 4}
                    enableZoom={false} 
                    onStart={() => setAutoRotate(false)}
                    onEnd={() => {
                        setTimeout(() => {
                            setAutoRotate(true)
                        }, 5000)
                    }}
                />
            </Suspense>
        </Canvas>
    )
}

// Hooks do three só podem ser usados se estiverem dentro de um Canvas
function CameraZoomIn({ from, to, speed }: { from: number, to: number, speed: number }) {

    const [startZoom, setStartZoom] = useState<boolean>(true)
    const camera = useThree(state => state.camera)

    useEffect(() => {
        camera.zoom = from
        camera.updateProjectionMatrix()
    }, [camera])

    useFrame(() => {
        if(!startZoom) return

        camera.zoom += (to - camera.zoom) * speed
        camera.updateProjectionMatrix()

        if(Math.abs(camera.zoom - to) < 0.1) {
            camera.zoom = to
            camera.updateProjectionMatrix()
            setStartZoom(false)
        }
    })

    return null
}