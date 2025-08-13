import * as THREE from "three"
import { Center, OrbitControls, OrthographicCamera, useGLTF } from "@react-three/drei"
import { Canvas, useFrame } from "@react-three/fiber"
import { memo, Suspense, useEffect, useMemo, useRef } from "react"
import CanvasLoader from "../ui/components/CanvasLoader"

const modelsInfo = {
    desktop: {
        gltfPath: './models/Demo_Monitor.glb',
        mesh: 'Monitor',
        scale: 10,
        position: [0, -1.5, 0],
        rotation: [0, Math.PI / 2 - 0.4, 0],
        minAzimuthAngle: -Math.PI / 4,
        maxAzimuthAngle: Math.PI / 4,
        minPolarAngle: Math.PI / 4,
        maxPolarAngle: Math.PI / 2,
        lightIntensity: 0.1,
    },
    mobile: {
        gltfPath: './models/Demo_Smartphone.glb',
        mesh: 'Glass_Glass_0',
        scale: 2.25,
        position: [0, 0, 0],
        rotation: [0, -Math.PI / 3, 0],
        minAzimuthAngle: Math.PI / 4,
        maxAzimuthAngle: 3 * Math.PI / 4,
        minPolarAngle: Math.PI / 4,
        maxPolarAngle: 3 * Math.PI / 4,
        lightIntensity: 0.5,
    }
}

interface MockupProps {
    videoPath: string
    device: 'desktop' | 'mobile'
}

const MockupCanvas = memo(({ videoPath, device } : MockupProps) => {

    return (
        <Canvas className="w-full h-full">
            <OrthographicCamera
                makeDefault
                position={[0, 5, 25]}
                zoom={80}
                castShadow
            />
            <ambientLight intensity={modelsInfo[device].lightIntensity} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={0.2}
                castShadow
            />
            <OrbitControls 
                enableZoom={false} 
                minAzimuthAngle={modelsInfo[device].minAzimuthAngle} 
                maxAzimuthAngle={modelsInfo[device].maxAzimuthAngle} 
                minPolarAngle={modelsInfo[device].minPolarAngle} 
                maxPolarAngle={modelsInfo[device].maxPolarAngle} 
            />
            <Center>
                <Suspense fallback={<CanvasLoader />}>
                    <MockupModel videoPath={videoPath} device={device} />
                </Suspense>
            </Center>
        </Canvas>
    )
})

export default MockupCanvas


function MockupModel({ videoPath, device } : MockupProps) {

    const gltf = useGLTF(modelsInfo[device].gltfPath)
    
    // Clona a cena para não compartilhar a mesma instância
    const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene])

    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        if(device !== 'mobile') return
        scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
            console.log(`Mesh: ${obj.name}`, obj.material);
            }
        });
    }, [scene]);

    useEffect(() => {
        const screenMesh = scene.getObjectByName(modelsInfo[device].mesh)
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
        videoTexture.flipY = device === 'mobile'; // Inverte o Y para mobile
        videoTexture.minFilter = THREE.LinearFilter;
        videoTexture.magFilter = THREE.LinearFilter;
        videoTexture.format = THREE.RGBAFormat;

        if (device === 'mobile') {
            // Roda a textura 90º (sentido horário)
            videoTexture.rotation = Math.PI / 2;
            videoTexture.center.set(0.5, 0.5); // roda em torno do centro
            // Ajusta repeat/offset se necessário para encaixar
            videoTexture.repeat.set(1, 1);
            videoTexture.offset.set(0, 0);
        }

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
            scale={modelsInfo[device].scale} 
            position={modelsInfo[device].position} 
            rotation={modelsInfo[device].rotation} 
        />
    )
}
