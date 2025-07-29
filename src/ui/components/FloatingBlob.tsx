import * as THREE from "three";
import { Float, GradientTexture, Html, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import DNA from "../models/DNA";

const INITIAL_DISTORT = 0.3
const TARGET_DISTORT = 0.4
const INITIAL_ROTATION = 0.03
const TARGET_ROTATION = 0.12
const INITIAL_DNA_ROTATION = 0.005
const TARGET_DNA_ROTATION = 0.08
const INITIAL_ORBIT_SPEED = 1
const TARGET_ORBIT_SPEED = 5


export default function FloatingBlob({ setOrbitMultiplier }: { setOrbitMultiplier: React.Dispatch<React.SetStateAction<number>> }) {
    
    const [boost, setBoost] = useState<boolean>(false)

    const meshRef = useRef<THREE.Mesh>(null)
    const matRef = useRef<any>(null)
    const dnaRef = useRef<any>(null)

    const targetDistort = useRef<number>(INITIAL_DISTORT)
    const currentRotation = useRef<number>(INITIAL_ROTATION)
    const targetRotation = useRef<number>(INITIAL_ROTATION)
    const currentDnaRotation = useRef<number>(INITIAL_DNA_ROTATION)
    const targetDnaRotation = useRef<number>(INITIAL_DNA_ROTATION)
    const targetOrbit = useRef<number>(INITIAL_ORBIT_SPEED)

    const audioRef = useRef<HTMLAudioElement | null>(null)
    const fadeInterval = useRef<ReturnType<typeof setInterval> | null>(null)

    useEffect(() => {
    return () => {
        if (fadeInterval.current) clearInterval(fadeInterval.current);
    };
}, []);

    const fadeInAudio = () => {
        if(!audioRef.current) return
        audioRef.current.volume = 0
        audioRef.current.play()
        if(fadeInterval.current !== null) clearInterval(fadeInterval.current)
        fadeInterval.current = null
        fadeInterval.current = setInterval(() => {
            if(!audioRef.current) return
            if(audioRef.current.volume < 0.2) {
                audioRef.current.volume = Math.min(0.2, audioRef.current.volume + 0.01)
            } else {
                audioRef.current.volume = 0.2
                clearInterval(fadeInterval.current!)
            }
        }, 50)
    }

    const fadeOutAudio = () => {
        if(!audioRef.current) return
        if(fadeInterval.current) clearInterval(fadeInterval.current)
        fadeInterval.current = setInterval(() => {
            if(!audioRef.current) return
            if(audioRef.current.volume > 0) {
                audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.01)
            } else {
                audioRef.current.volume = 0
                audioRef.current.pause()
                audioRef.current.currentTime = 0
                clearInterval(fadeInterval.current!)
            }
        }, 50)
    }

    useFrame(() => {
        if(!meshRef.current || !matRef.current || !dnaRef.current) return

        meshRef.current.rotation.x += currentRotation.current
        meshRef.current.rotation.y += currentRotation.current
        currentRotation.current += (targetRotation.current - currentRotation.current) * 0.03
        currentDnaRotation.current += (targetDnaRotation.current - currentDnaRotation.current) * 0.03

        matRef.current.distort += (targetDistort.current - matRef.current.distort) * 0.08

        dnaRef.current.rotation.y -= currentDnaRotation.current

        setOrbitMultiplier(prev => prev + (targetOrbit.current - prev) * 0.05)
    })

    const handlePointerDown = () => {
        targetDistort.current = TARGET_DISTORT
        targetRotation.current = TARGET_ROTATION
        targetOrbit.current = TARGET_ORBIT_SPEED
        targetDnaRotation.current = TARGET_DNA_ROTATION
        setBoost(true)
        fadeInAudio()
    }

    const handlePointerLeave = () => {
        targetDistort.current = INITIAL_DISTORT
        targetRotation.current = INITIAL_ROTATION
        targetOrbit.current = INITIAL_ORBIT_SPEED
        targetDnaRotation.current = INITIAL_DNA_ROTATION
        setBoost(false)
        fadeOutAudio()
    }
    
    return (
        <>
            <Float speed={4} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh 
                    ref={meshRef} 
                    position={[0, 0, 0]}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerLeave}
                    onPointerLeave={handlePointerLeave}
                >
                    <sphereGeometry args={[0.8, 64, 64]} />
                    <MeshDistortMaterial
                        ref={matRef}
                        attach="material"
                        emissive="#6366f1"
                        emissiveIntensity={0.1}
                        metalness={0.3}
                    >
                        <GradientTexture
                            stops={[0, 1]}
                            colors={['#8b5cf6', '#3b82f6']}
                            size={1024}
                        />
                    </MeshDistortMaterial>
                </mesh>

                <DNA ref={dnaRef} position={[0, -0.05, 1.2]} scale={0.3} rotation={[0, 0, -Math.PI / 12]} />
                
                <mesh scale={1.2} position={[0, 0, -0.5]}>
                    <circleGeometry args={[0.8, 64, 64]} />
                    <meshBasicMaterial color="#6366f1" transparent opacity={0.15} />
                </mesh>

                <Sparkles count={20} color="#93c5fd" size={2} scale={1.25} speed={0.5} noise={1} />
                <Sparkles count={10} color="#ffffff" size={1.2} scale={1.5} speed={0.8} noise={1.4} />
            </Float>
            <Html>
                <audio ref={audioRef} src="/assets/sounds/bubbles.mp3" loop preload="auto" />
            </Html>
        </>
        
    )
}