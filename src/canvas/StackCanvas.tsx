import { Environment, Html, Line } from "@react-three/drei";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Children, cloneElement, isValidElement, Suspense, useMemo, useRef, useState } from "react";
import { Group, Texture, TextureLoader, Vector3 } from "three";
import * as THREE from 'three';
import { AnimatePresence, motion } from 'motion/react';
import FloatingBlob from "../ui/components/FloatingBlob";
import CanvasLoader from "../ui/components/CanvasLoader";
import MetaBalls from "../ui/components/MetaBalls";

export default function StackCanvas() {
    const astroTexture = useLoader(TextureLoader, '/assets/icons/astro.svg')
    const djangoTexture = useLoader(TextureLoader, '/assets/icons/django.svg')
    const dockerTexture = useLoader(TextureLoader, '/assets/icons/docker.svg')
    const figmaTexture = useLoader(TextureLoader, '/assets/icons/figma.svg')
    const gitTexture = useLoader(TextureLoader, '/assets/icons/git.svg')
    const javaTexture = useLoader(TextureLoader, '/assets/icons/java.svg')
    const mysqlTexture = useLoader(TextureLoader, '/assets/icons/mysql.svg')
    const pythonTexture = useLoader(TextureLoader, '/assets/icons/python.svg')
    const reactTexture = useLoader(TextureLoader, '/assets/icons/react.svg')
    const springTexture = useLoader(TextureLoader, '/assets/icons/spring.svg')
    const tailwindcssTexture = useLoader(TextureLoader, '/assets/icons/tailwindcss.svg')
    const typescriptTexture = useLoader(TextureLoader, '/assets/icons/typescript.svg')

    const [orbitMultiplier, setOrbitMultiplier] = useState<number>(1)
    const [boost, setBoost] = useState<boolean>(false)

    return (
        <>
            <Canvas camera={{ position: [0, 0, 8], fov: 25 }}>
                <Suspense fallback={<CanvasLoader />}>
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[5, 5, 5]} intensity={1} />

                    <FloatingBlob setOrbitMultiplier={setOrbitMultiplier} setBoost={setBoost} />

                    <OrbitPath 
                        axis='x' 
                        inclination={11 * Math.PI / 15} 
                        secondaryInclination={Math.PI / 16} 
                        offset={Math.PI /3}
                    >
                        <OrbitingIcon texture={reactTexture} label='React' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={tailwindcssTexture} label='TailwindCSS' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={figmaTexture} label='Figma' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={typescriptTexture} label='Typescript' orbitMultiplier={orbitMultiplier} />
                    </OrbitPath>

                    <OrbitPath 
                        axis='x' 
                        inclination={-11 * Math.PI / 15} 
                        secondaryInclination={Math.PI / 16} 
                        offset={2 * Math.PI / 3}
                    >
                        <OrbitingIcon texture={javaTexture} label='Java' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={pythonTexture} label='Python' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={springTexture} label='Spring' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={djangoTexture} label='Django' orbitMultiplier={orbitMultiplier} />
                    </OrbitPath>

                    <OrbitPath 
                        axis='z'  
                        inclination={11 * Math.PI / 20} 
                        secondaryInclination={11 * Math.PI / 20} 
                        offset={Math.PI /2}
                    >
                        <OrbitingIcon texture={astroTexture} label='Astro' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={mysqlTexture} label='MySQL' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={dockerTexture} label='Docker' orbitMultiplier={orbitMultiplier} />
                        <OrbitingIcon texture={gitTexture} label='Git' orbitMultiplier={orbitMultiplier} />
                    </OrbitPath>
                </Suspense>
            </Canvas>

            {/* METABALLS */}
            <div className="absolute top-0 left-25 size-80 -z-10">
                <MetaBalls 
                    className="w-full h-full relative"
                    color="#1a1a1c"
                    ballCount={10}
                    animationSize={32}
                    enableTransparency={true}
                    enableMouseInteraction={false}
                    clumpFactor={1}
                    speed={boost ? 1 : 0.2}
                />
            </div>
            <div className="absolute top-40 -right-10 size-120 -z-10">
                <MetaBalls 
                    className="w-full h-full relative"
                    color="#1a1a1c"
                    ballCount={15}
                    animationSize={25}
                    enableTransparency={true}
                    enableMouseInteraction={false}
                    clumpFactor={0.9}
                    speed={boost ? 0.5 : 0.1}
                />
            </div>
        </>
    )
}

type OrbitingIconProps = {
    texture: Texture;
    label: string;
    speed?: number;
    radius?: number;
    offset?: number;
    inclination?: number;
    secondaryInclination?: number;
    axis?: 'x' | 'y' | 'z';
    orbitMultiplier?: number;
}

function OrbitingIcon({ 
    texture, 
    label, 
    axis = 'z',
    speed = 0.18, 
    radius = 2, 
    orbitMultiplier = 1,
    offset, 
    inclination = Math.PI / 2, 
    secondaryInclination = Math.PI / 2, 
}: OrbitingIconProps) {
    
    const [showLabel, setShowLabel] = useState<boolean>(false)
    const groupRef = useRef<Group>(null)
    const angleRef = useRef<number>(offset)

    useFrame((_, delta) => {
        if(!groupRef.current || angleRef.current === undefined || angleRef.current === null) return

        angleRef.current += delta * speed * orbitMultiplier
        const angle = angleRef.current

        const basePos = new THREE.Vector3();

        switch (axis) {
            case 'x': // plano YZ
                basePos.set(0, Math.cos(angle) * radius, Math.sin(angle) * radius)
                break
            case 'y': // plano XZ
                basePos.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)
                break
            case 'z': // plano XY
            default:
                basePos.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
                break
        }

        // Rotação 1 (ex: ao redor de eixo Z para inclinar plano no XY)
        basePos.applyAxisAngle(new THREE.Vector3(0, 0, 1), inclination ?? 0);

        // Rotação 2 (extra, para inclinar o plano noutro eixo - por ex: ao redor do X)
        basePos.applyAxisAngle(new THREE.Vector3(1, 0, 0), secondaryInclination ?? 0);

        // Atualiza posição
        groupRef.current.position.copy(basePos);
    })

    return (
        <group ref={groupRef}>
            <mesh 
                position={[0, 0, -0.01]} /* ligeiramente atrás para não ocultar o ícone */
                onPointerOver={() => {
                    setShowLabel(true)
                    setTimeout(() => {
                        setShowLabel(false)
                    }, 4000)
                }}
            >
                <circleGeometry args={[0.16, 32]} />
                <meshBasicMaterial color='#333333' />
                <pointLight intensity={0.75} distance={3} />
            </mesh>
            <mesh>
                <planeGeometry args={[0.2, 0.2]} />
                <meshBasicMaterial map={texture} transparent />
            </mesh>
            <Html center>
                <AnimatePresence>
                    {showLabel && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            className='text-xs text-center text-white min-w-12 p-px bg-accent rounded-full mt-12'
                        >
                            {label}
                        </motion.div>
                    )}
                </AnimatePresence>
            </Html>
        </group>
    )
}

type OrbitPathProps = {
    radius?: number;
    inclination: number;
    secondaryInclination: number;
    axis?: 'x' | 'y' | 'z';
    offset: number;
    segments?: number;
    dashSize?: number;
    gapSize?: number;
    color?: string;
    opacity?: number;
    children: React.ReactNode;
}

function OrbitPath({ 
    radius = 1.6, 
    inclination, 
    secondaryInclination, 
    offset,
    segments = 128, 
    dashSize = 0.1, 
    gapSize = 0.1, 
    color = '#ffffff', 
    opacity = 0.06,
    axis = 'z',
    children
}: OrbitPathProps) {

    const points = useMemo(() : Vector3[] => {
        const pts: Vector3[] = []
        for(let i = 0; i <= segments; i++) {
            const angle = (i / segments) * 2 * Math.PI
            
            const basePos = new THREE.Vector3();

            switch (axis) {
                case 'x': // plano YZ
                    basePos.set(0, Math.cos(angle) * radius, Math.sin(angle) * radius)
                    break
                case 'y': // plano XZ
                    basePos.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)
                    break
                case 'z': // plano XY
                default:
                    basePos.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
                    break
            }

            // Rotação 1 (ex: ao redor de eixo Z para inclinar plano no XY)
            basePos.applyAxisAngle(new THREE.Vector3(0, 0, 1), inclination ?? 0);

            // Rotação 2 (extra, para inclinar o plano noutro eixo - por ex: ao redor do X)
            basePos.applyAxisAngle(new THREE.Vector3(1, 0, 0), secondaryInclination ?? 0);

            // Adiciona a posição ao array
            pts.push(basePos)
        }
        return pts
    }, [segments, radius, inclination, secondaryInclination])

    const childrenCount = Children.count(children)

    return (
        <>
            {/* Renderiza os filhos com radius e inclination injetados */}
            {Children.map(children, (child, idx) => {
                if(isValidElement(child)) {
                    const childOffset = offset + (idx / childrenCount) * 2 * Math.PI
                    return cloneElement(child as React.ReactElement<any>, { radius, inclination, secondaryInclination, axis, offset: childOffset })
                }
                return child
            })}

            <Line
                points={points}
                color={color}
                lineWidth={1}
                dashed
                dashSize={dashSize}
                gapSize={gapSize}
                transparent
                opacity={opacity}
                depthTest={false} /* Ignora a profundidade da linha para os ícones ficarem sempre à frente */
            />
        </>
    )
}
