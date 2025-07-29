import { useGLTF, Html } from "@react-three/drei";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";


export default function FlashlightCanvas() {
    // Referência para o próprio container do Canvas
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Estado para armazenar a posição global do mouse
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // Efeito para rastrear a posição do mouse em toda a janela
    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            setMousePosition({ x: event.clientX, y: event.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
    
    return (
        <div 
            ref={containerRef} 
            className="absolute inset-0 w-full h-full overflow-visible"
            style={{ zIndex: 10 }}
        >
            <Canvas 
                shadows 
                orthographic 
                camera={{ position: [0, 0, 10], zoom: 100 }}
                style={{ 
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none' // Importante: não intercepta eventos do mouse
                }}
            >
                <ambientLight intensity={0.05} />
                <BackgroundMeme />
                <Flashlight 
                    containerRef={containerRef} 
                    globalMousePosition={mousePosition} 
                />
            </Canvas>
        </div>
    )
}

// Props para passar a referência do container e posição global do mouse
interface FlashlightProps {
    containerRef: React.RefObject<HTMLDivElement | null>;
    globalMousePosition: { x: number; y: number };
}

function Flashlight({ containerRef, globalMousePosition }: FlashlightProps) {
    const { viewport } = useThree();
    const modelRef = useRef<THREE.Group>(null);
    const clickAreaRef = useRef<THREE.Mesh>(null);
    const lightRef = useRef<THREE.SpotLight>(null);
    const targetRef = useRef<THREE.Object3D>(null);
    const modelLightRef = useRef<THREE.PointLight>(null);
    const { scene } = useGLTF('/models/Flashlight.glb');
    
    const [isOn, setIsOn] = useState(false);
    
    // Refs para movimento
    const currentPos = useRef(new THREE.Vector3());
    const targetPos = useRef(new THREE.Vector3());
    const currentTargetPos = useRef(new THREE.Vector3(0, 0, -2));
    const targetLightPos = useRef(new THREE.Vector3());
    const isMoving = useRef(false);
    const lastMoveTime = useRef(Date.now());
    
    // Refs para efeito de intensidade variável
    const baseIntensity = 120;
    const intensityVariation = useRef(1.0);
    const intensityPhase = useRef(0);
    const lightColor = useRef(new THREE.Color('#ffffff'));
    const variationFactor = 1.5;
    
    // Função para converter coordenadas da página para coordenadas do Three.js
    const convertToThreeCoords = (x: number, y: number) => {
        if (!containerRef.current) return { x: 0, y: 0 };
        
        // Obtém a posição e dimensões do container
        const rect = containerRef.current.getBoundingClientRect();
        
        // Converte para coordenadas relativas ao container (-1 a 1)
        const relX = ((x - rect.left) / rect.width) * 2 - 1;
        const relY = -((y - rect.top) / rect.height) * 2 + 1;
        
        // Converte para coordenadas do viewport Three.js
        return {
            x: relX * (viewport.width / 2),
            y: relY * (viewport.height / 2)
        };
    };
    
    // Toggle da lanterna com click em toda a janela
    useEffect(() => {
        const handleClick = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            
            // Calcula a distância entre o mouse e o centro da lanterna
            const mouseX = globalMousePosition.x;
            const mouseY = globalMousePosition.y;
            const lanternaX = rect.left + rect.width/2 + currentPos.current.x * (rect.width/viewport.width);
            const lanternaY = rect.top + rect.height/2 - currentPos.current.y * (rect.height/viewport.height);
            
            const distance = Math.sqrt(Math.pow(mouseX - lanternaX, 2) + Math.pow(mouseY - lanternaY, 2));
            
            // Se o clique for perto da lanterna, liga/desliga
            if (distance < 50) {
                setIsOn(prev => !prev);
            }
        };
        
        window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, [viewport]);
    
    useEffect(() => {
        if (targetRef.current && lightRef.current) {
            lightRef.current.target = targetRef.current;
            targetRef.current.position.set(0, 0, -2);
            currentTargetPos.current.set(0, 0, -2);
        }
    }, []);

    useFrame((_, delta) => {
        if (!modelRef.current || !lightRef.current || !targetRef.current || !clickAreaRef.current || !modelLightRef.current) return;

        // Converte a posição global do mouse para coordenadas do Three.js
        const threeCoords = convertToThreeCoords(globalMousePosition.x, globalMousePosition.y);
        
        // Detecta movimento significativo
        const prevPos = currentPos.current;
        const mouseDelta = Math.sqrt(
            Math.pow(threeCoords.x - prevPos.x, 2) + 
            Math.pow(threeCoords.y - prevPos.y, 2)
        );
        
        if (mouseDelta > 0.1) {
            isMoving.current = true;
            lastMoveTime.current = Date.now();
        } else if (Date.now() - lastMoveTime.current > 300) {
            isMoving.current = false;
        }
        
        // Movimento suave sem restrições
        const moveSpeed = isMoving.current ? 0.1 : 0.02;
        targetPos.current.set(threeCoords.x, threeCoords.y, 5);
        currentPos.current.lerp(targetPos.current, moveSpeed);
        
        // Atualiza posições
        modelRef.current.position.copy(currentPos.current);
        clickAreaRef.current.position.copy(currentPos.current);
        
        // Centro da tela
        const screenCenter = new THREE.Vector3(0, 0, 0);
        
        // Variação baseada no tempo
        const time = Date.now() * 0.001;
        const timeOffset = new THREE.Vector3(
            Math.sin(time * 0.5) * 0.5,
            Math.cos(time * 0.3) * 0.5,
            0
        );
        
        // Calcula vetor da lanterna para o centro
        const toCenter = new THREE.Vector3()
          .subVectors(screenCenter, currentPos.current)
          .normalize();
        
        // Variação na direção
        const movementOffset = new THREE.Vector3(
            Math.sin(currentPos.current.x * 0.3) * variationFactor + timeOffset.x,
            Math.cos(currentPos.current.y * 0.3) * variationFactor + timeOffset.y,
            0
        );
        
        // Posição base do alvo
        const maxDistance = Math.min(viewport.width, viewport.height) * 0.4;
        const targetDistanceFromCenter = Math.min(
          currentPos.current.distanceTo(screenCenter) * 0.8,
          maxDistance
        );
        
        // Posição do alvo com variação
        targetLightPos.current.copy(screenCenter)
          .addScaledVector(toCenter, -targetDistanceFromCenter)
          .add(movementOffset);
          
        // Movimento suave do alvo da luz
        const targetMoveSpeed = isMoving.current ? 0.03 : 0.01;
        currentTargetPos.current.lerp(targetLightPos.current, targetMoveSpeed);
        
        // Aplica a posição ao alvo
        if (isMoving.current) {
            targetRef.current.position.set(
                currentTargetPos.current.x + (Math.random() - 0.5) * 0.05,
                currentTargetPos.current.y + (Math.random() - 0.5) * 0.05,
                -2
            );
        } else {
            targetRef.current.position.copy(currentTargetPos.current);
            targetRef.current.position.z = -2;
        }
        targetRef.current.updateMatrixWorld();
        
        // Orientação da lanterna
        modelRef.current.lookAt(targetRef.current.position);
        modelRef.current.rotateZ(Math.PI);
        modelRef.current.rotateY(Math.PI);
        
        // Posiciona a luz na ponta da lanterna
        const lightOffset = new THREE.Vector3(0, 0, -2.5);
        const lightPos = new THREE.Vector3();
        lightOffset.applyQuaternion(modelRef.current.quaternion);
        lightPos.copy(modelRef.current.position).add(lightOffset);
        lightRef.current.position.copy(lightPos);
        
        // Luz decorativa
        modelLightRef.current.intensity = isOn ? 1.5 : 0.4;
        modelLightRef.current.position.copy(lightPos);
        modelLightRef.current.distance = isOn ? 5 : 3;
        
        // ---- EFEITO DE INTENSIDADE VARIÁVEL REALISTA ----
        intensityPhase.current += delta * (isMoving.current ? 2 : 1);
        
        if (isOn) {
            const slowPulse = Math.sin(intensityPhase.current * 0.5) * 0.12;
            const fastPulse = Math.sin(intensityPhase.current * 6) * 0.04;
            const microPulse = Math.sin(intensityPhase.current * 20) * 0.02;
            const movementJitter = isMoving.current ? (Math.random() - 0.5) * 0.05 : 0;
            const powerDip = Math.sin(intensityPhase.current * 0.1) > 0.95 ? 
                -0.15 * Math.pow(Math.sin(intensityPhase.current * 1.5), 2) : 0;
            
            intensityVariation.current = 1.0 + slowPulse + fastPulse + microPulse + movementJitter + powerDip;
            intensityVariation.current = Math.max(0.85, Math.min(1.15, intensityVariation.current));
            
            lightRef.current.intensity = baseIntensity * intensityVariation.current;
            lightRef.current.angle = 0.2 + slowPulse * 0.04;
            lightRef.current.penumbra = 0.8 + slowPulse * 0.05;
            
            const hue = 0.08 + slowPulse * 0.02;
            const saturation = 0.1 + fastPulse * 0.05;
            const lightness = 1.0;
            
            lightColor.current.setHSL(hue, saturation, lightness);
            lightRef.current.color = lightColor.current;
            
            modelLightRef.current.intensity = 1.5 - slowPulse * 0.2;
        } else {
            lightRef.current.intensity = 0;
        }
    });

    return (
        <>
            <mesh 
                ref={clickAreaRef} 
                visible={false}
            >
                <sphereGeometry args={[2, 32, 32]} />
                <meshBasicMaterial transparent opacity={0.0} />
            </mesh>
            
            <directionalLight 
                position={[5, 5, 5]}
                intensity={0.15}
                target={modelRef.current || undefined}
            />
            
            <group ref={modelRef}>
                <primitive object={scene} scale={0.05} />
                
                <spotLight
                    ref={lightRef}
                    intensity={isOn ? baseIntensity : 0}
                    angle={0.2}
                    penumbra={0.8}
                    distance={35}
                    decay={1.5}
                    castShadow
                    color="#ffffff"
                />
                
                <pointLight 
                    ref={modelLightRef}
                    intensity={isOn ? 1.5 : 0.4}
                    distance={isOn ? 5 : 3}
                    decay={1.5}
                    color="#aaccff"
                />
            </group>
            
            <object3D ref={targetRef} />
        </>
    )
}

function BackgroundMeme() {
    const { viewport } = useThree();
    const texture = useLoader(THREE.TextureLoader, '/assets/images/gigachad.jpeg');
    
    return (
        <mesh receiveShadow position={[0, 0, -1]}>
            <planeGeometry args={[viewport.width, viewport.height]} />
            <meshStandardMaterial 
                map={texture} 
                roughness={0.8}
                metalness={0.1}
            />
        </mesh>
    )
}