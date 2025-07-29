import * as THREE from "three"
import { Center, OrbitControls, OrthographicCamera, useGLTF } from "@react-three/drei"
import { Canvas, useFrame } from "@react-three/fiber"
import { Suspense, useEffect, useRef } from "react"
import CanvasLoader from "../ui/components/CanvasLoader"

export default function MockupCanvas({ videoPath }: { videoPath: string }) {

    return (
        <Canvas className="w-full h-full">
            <OrthographicCamera
                makeDefault
                position={[0, 5, 25]}
                zoom={80}
                castShadow
            />
            <ambientLight intensity={0.1} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={0.2}
                castShadow
            />
            <OrbitControls 
                enableZoom={false} 
                minAzimuthAngle={-Math.PI / 4} 
                maxAzimuthAngle={Math.PI / 4} 
                minPolarAngle={0} 
                maxPolarAngle={Math.PI / 2} 
            />
            <Center>
                <Suspense fallback={<CanvasLoader />}>
                    <MockupModel videoPath={videoPath} />
                </Suspense>
            </Center>
        </Canvas>
    )
}

function MockupModel({ videoPath }: { videoPath: string }) {

    const { scene } = useGLTF('./models/Demo_Monitor.glb')
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const screenMesh = scene.getObjectByName('Monitor')
        if(!screenMesh) {
            console.warn('Screen mesh not found in the model')
            return
        }

        const video = document.createElement('video')
        video.src = videoPath
        video.loop = true
        video.muted = true
        video.playsInline = true
        video.autoplay = true
        video.controls = true
        videoRef.current = video

        video.play().catch(console.error)

        const videoTexture = new THREE.VideoTexture(video);
        videoTexture.flipY = false
        videoTexture.minFilter = THREE.LinearFilter;
        videoTexture.magFilter = THREE.LinearFilter;
        videoTexture.format = THREE.RGBAFormat;

        (screenMesh as THREE.Mesh).material = new THREE.MeshBasicMaterial({
            map: videoTexture,
            color: new THREE.Color(0.4, 0.4, 0.4),
        });

    }, [scene])

    useFrame(() => {
        if (videoRef.current && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        }
    });

    return (
        <primitive 
            object={scene} 
            scale={10} 
            position={[0, -1.5, 0]} 
            rotation={[0, Math.PI / 2 - 0.4, 0]} 
        />
    )
}
