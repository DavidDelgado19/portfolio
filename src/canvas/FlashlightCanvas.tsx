import { useGLTF, Html } from "@react-three/drei";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function FlashlightCanvas({ cardRef } : { cardRef: React.RefObject<HTMLDivElement|null> }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({x: 0, y: 0});
    const [isInside, setIsInside] = useState(false);
    const [canvasLoaded, setCanvasLoaded] = useState(false);
    
    // Rastreia o mouse globalmente
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current && cardRef.current) {
                const rect = cardRef.current.getBoundingClientRect();
                
                // Posição do mouse relativa ao card (não ao container)
                const relativeX = e.clientX - rect.left;
                const relativeY = e.clientY - rect.top;
                
                // Verifica se o mouse está dentro do card
                const inside = (
                    relativeX >= 0 && 
                    relativeX <= rect.width && 
                    relativeY >= 0 && 
                    relativeY <= rect.height
                );
                
                setIsInside(inside);
                setMousePosition({x: relativeX, y: relativeY});
            }
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div 
            ref={containerRef}
            className="relative w-full h-full pointer-events-auto"
        >
            <Canvas
                shadows
                orthographic
                camera={{ position: [0, 0, 10], zoom: 100 }}
                style={{ overflow: 'visible' }}
                onCreated={() => {
                    // Atraso para garantir que o canvas está estabilizado
                    setTimeout(() => setCanvasLoaded(true), 1000);
                }}
            >
                <ambientLight intensity={0.001} /> {/* Quase invisível */}
                <Suspense fallback={null}>
                    <BackgroundMeme 
                        cardRef={cardRef} 
                        containerRef={containerRef} 
                        canvasLoaded={canvasLoaded} 
                    />
                    <Flashlight 
                        containerRef={containerRef}
                        cardRef={cardRef}
                        mousePosition={mousePosition} 
                        isInside={isInside}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}

interface FlashlightProps {
    containerRef: React.RefObject<HTMLDivElement|null>;
    cardRef: React.RefObject<HTMLDivElement|null>; // Adicione esta linha
    mousePosition: {x: number, y: number};
    isInside: boolean;
}

function Flashlight({ containerRef, cardRef, mousePosition, isInside } : FlashlightProps) {
    const { viewport } = useThree();
    const modelRef = useRef<THREE.Group>(null);
    const clickAreaRef = useRef<THREE.Mesh>(null);
    const lightRef = useRef<THREE.SpotLight>(null);
    const targetRef = useRef<THREE.Object3D>(null);
    const modelLightRef = useRef<THREE.PointLight>(null);
    const { scene } = useGLTF('/models/Flashlight.glb');
    
    const [isOn, setIsOn] = useState(false);
    const [opacity, setOpacity] = useState(1);
    const [htmlOpacity, setHtmlOpacity] = useState(1); // Novo estado para opacidade do HTML
    const [exitFade, setExitFade] = useState(1.0); // Novo estado para controle de fade da luz
    
    // Refs para movimento
    const currentPos = useRef(new THREE.Vector3());
    const targetPos = useRef(new THREE.Vector3());
    const currentTargetPos = useRef(new THREE.Vector3(0, 0, -2));
    const targetLightPos = useRef(new THREE.Vector3());
    const isMoving = useRef(false);
    const lastMoveTime = useRef(Date.now());
    
    // Refs para efeito de intensidade variável
    const baseIntensity = 120; // Reduzido de 180 para 120
    const intensityVariation = useRef(1.0);
    const intensityPhase = useRef(0);
    const lightColor = useRef(new THREE.Color('#e0ccff'));
    

    const movementLimit = 8;
    
    // Toggle da lanterna
    const toggleLight = () => {
        setIsOn(prev => !prev);
        const audio = new Audio(isOn ? '/assets/sounds/switch-off.mp3' : '/assets/sounds/switch-on.mp3');
        audio.volume = 0.1;
        audio.play();
    };

    // Converte posição do mouse para coordenadas Three.js
    const getThreePosition = () => {
      if (!containerRef.current || !cardRef.current) return {x: 0, y: 0};
      
      const cardRect = cardRef.current.getBoundingClientRect();
      
      // MEIO-TERMO no deslocamento
      const normalizedX = ((mousePosition.x / cardRect.width) * 2.4) - 1.2; // Reduzido de 3.0 para 2.4
      const normalizedY = -(((mousePosition.y / cardRect.height) * 2.4) - 1.2); // Reduzido de 3.0 para 2.4
      
      return {
        x: normalizedX * (viewport.width / 2.3), // Ajustado de /2 para /2.3
        y: normalizedY * (viewport.height / 2.3) // Ajustado de /2 para /2.3
      };
    };

    useEffect(() => {
        if (targetRef.current && lightRef.current) {
            lightRef.current.target = targetRef.current;
            targetRef.current.position.set(0, 0, -2);
            currentTargetPos.current.set(0, 0, -2);
        }
    }, []);

    // Adicione estas constantes no início da função Flashlight
    const edgeFadeDistance = 8; // Distância da borda onde começa o fade out
    const edgeFadeRange = 20; // Extensão da zona de fade out

    useFrame((_, delta) => {
        if (!modelRef.current || !lightRef.current || !targetRef.current || !clickAreaRef.current || !modelLightRef.current) return;

        // Posição do mouse em coordenadas Three.js
        const threePos = getThreePosition();
        const x = threePos.x;
        const y = threePos.y;
        
        // Detecta movimento significativo
        const mouseDelta = Math.sqrt(
            Math.pow(x - currentPos.current.x, 2) + 
            Math.pow(y - currentPos.current.y, 2)
        );
        
        if (mouseDelta > 0.1) {
            isMoving.current = true;
            lastMoveTime.current = Date.now();
        } else if (Date.now() - lastMoveTime.current > 300) {
            isMoving.current = false;
        }
        
        // Limite de movimento máximo para evitar que a lanterna vá muito longe
        targetPos.current.set(x, y, 5);
        
        let distanceFromCenter = Math.sqrt(x * x + y * y);
        if (distanceFromCenter > movementLimit) {
            const factor = movementLimit / distanceFromCenter;
            targetPos.current.x = x * factor;
            targetPos.current.y = y * factor;
        }
        
        // 1. Detectar proximidade das bordas do canvas
        const cardRect = cardRef.current?.getBoundingClientRect();
        const canvasRect = containerRef.current?.getBoundingClientRect();
        
        if (cardRect && canvasRect) {
            // Calcular os limites do canvas em coordenadas Three.js
            const leftEdge = -(viewport.width / 2);
            const rightEdge = viewport.width / 2;
            const topEdge = viewport.height / 2;
            const bottomEdge = -(viewport.height / 2);
            
            // Calcular a distância até cada borda
            const distToLeft = Math.abs(currentPos.current.x - leftEdge);
            const distToRight = Math.abs(rightEdge - currentPos.current.x);
            const distToTop = Math.abs(topEdge - currentPos.current.y);
            const distToBottom = Math.abs(currentPos.current.y - bottomEdge);
            
            // Encontrar a menor distância (borda mais próxima)
            const minEdgeDistance = Math.min(distToLeft, distToRight, distToTop, distToBottom);
            
            // Simples: se está próximo da borda, começa a desaparecer
            const edgeThreshold = 8;
            if (minEdgeDistance < edgeThreshold) {
                // Quanto mais perto da borda, mais transparente
                const newOpacity = minEdgeDistance / edgeThreshold;
                setOpacity(newOpacity);
            } else {
                // Longe das bordas -> completamente visível
                setOpacity(1);
            }
        } else {
            // Fallback
            setOpacity(1);
        }
        
        // Controla a visibilidade do HTML - fade suave
        const targetHtmlOpacity = isInside ? 0 : 1; // 0 quando o mouse está dentro, 1 quando fora
        
        setHtmlOpacity(prev => {
            if (targetHtmlOpacity > prev) {
                // Fade in (quando o mouse sai)
                return Math.min(prev + delta * 2, targetHtmlOpacity);
            } else {
                // Fade out (quando o mouse entra)
                return Math.max(prev - delta * 3, targetHtmlOpacity);
            }
        });
        
        // Movimento suave - valores menores para movimento mais suave
        let moveSpeed = isMoving.current ? 0.08 : 0.015; // Reduzido de 0.1 para 0.08 e de 0.02 para 0.015
        currentPos.current.lerp(targetPos.current, moveSpeed);
        
        // Atualiza posições
        modelRef.current.position.copy(currentPos.current);
        clickAreaRef.current.position.copy(currentPos.current);
        
        // Ponto exato onde o ponteiro está apontando (em coordenadas 3D)
        const exactPointerPoint = new THREE.Vector3(x, y, -2);

        // Definimos uma "zona máxima" onde o foco pode chegar (2/3 do caminho para as bordas)
        const maxZoneRadius = Math.min(viewport.width, viewport.height) * 0.35; // 70% do centro para as bordas

        // Calcula o vetor do centro para o ponteiro
        const screenCenter = new THREE.Vector3(0, 0, 0);
        const centerToPointer = new THREE.Vector3().subVectors(exactPointerPoint, screenCenter);
        distanceFromCenter = centerToPointer.length();

        const normalizedDistance = Math.min(distanceFromCenter / maxZoneRadius, 1);

        // Se o ponteiro estiver além da zona máxima, limitamos o alvo
        let limitedTarget;
        if (distanceFromCenter > maxZoneRadius) {
            // Ponto na direção do ponteiro mas limitado ao raio máximo
            const direction = centerToPointer.clone().normalize();
            limitedTarget = screenCenter.clone().addScaledVector(direction, maxZoneRadius);
        } else {
            // Dentro da zona máxima, pode seguir o ponteiro normalmente
            limitedTarget = exactPointerPoint.clone();
        }

        // Ainda aplica uma pequena suavização de movimento
        const followFactor = 0.9 - (Math.pow(normalizedDistance, 1.1) * 0.2); // Suavização mais leve
        targetLightPos.current.copy(currentPos.current).lerp(limitedTarget, followFactor);
        
        // Movimento suave do alvo da luz
        currentTargetPos.current.lerp(targetLightPos.current, isMoving.current ? 0.03 : 0.01);
        
        // Define a posição do alvo da luz (targetRef)
        targetRef.current.position.copy(currentTargetPos.current);
        
        // Orientação da lanterna - olha para o target
        modelRef.current.lookAt(targetRef.current.position);
        modelRef.current.rotateZ(Math.PI);
        modelRef.current.rotateY(Math.PI);
        
        // Posiciona a luz na ponta da lanterna
        const lightOffset = new THREE.Vector3(0, 0, -2.5);
        const lightPos = new THREE.Vector3();
        lightOffset.applyQuaternion(modelRef.current.quaternion);
        lightPos.copy(modelRef.current.position).add(lightOffset);
        lightRef.current.position.copy(lightPos);
        
        // Não definimos escala aqui, apenas visibilidade
        modelRef.current.visible = opacity > 0.05; // Pequeno limite para evitar flickering
        
        const slowPulse = Math.sin(intensityPhase.current * 0.5) * 0.08; // Reduzido de 0.12 para 0.08
        
        // Luz decorativa
        modelLightRef.current.intensity = opacity < 0.05 ? 0 : (1.5 - slowPulse * 0.2); // Remover * opacity
        modelLightRef.current.position.copy(lightPos);
        modelLightRef.current.distance = isOn ? 5 : 3;
        
        // Efeitos de intensidade variável
        intensityPhase.current += delta * (isMoving.current ? 2 : 1);
        
        if (isOn) {
            const fastPulse = Math.sin(intensityPhase.current * 6) * 0.04;
            const microPulse = Math.sin(intensityPhase.current * 20) * 0.02;
            const movementJitter = isMoving.current ? (Math.random() - 0.5) * 0.03 : 0; // Reduzido de 0.05 para 0.03
            const powerDip = Math.sin(intensityPhase.current * 0.1) > 0.95 ? 
                -0.15 * Math.pow(Math.sin(intensityPhase.current * 1.5), 2) : 0;
            
            intensityVariation.current = 1.0 + slowPulse + fastPulse + microPulse + movementJitter + powerDip;
            intensityVariation.current = Math.max(0.85, Math.min(1.15, intensityVariation.current));
            
            // Use Math.max para garantir que a luz desaparece completamente
            lightRef.current.intensity = opacity < 0.05 ? 0 : 
                baseIntensity * intensityVariation.current * exitFade;
            lightRef.current.angle = 0.2 + slowPulse * 0.04;
            lightRef.current.penumbra = 0.8 + slowPulse * 0.05;
            
            const hue = 0.25 + slowPulse * 0.02; // 0.25 é roxo
            const saturation = 0.2 + fastPulse * 0.05; // Reduzido de 0.3 para 0.2
            const lightness = 1.0;
            
            lightColor.current.setHSL(hue, saturation, lightness);
            lightRef.current.color = lightColor.current;
            
            modelLightRef.current.intensity = opacity < 0.05 ? 0 : (1.5 - slowPulse * 0.2) * opacity;
        } else {
            lightRef.current.intensity = 0;
            modelLightRef.current.intensity = opacity < 0.05 ? 0 : 0.4; // Remover * opacity
        }
        
        // Fade suave da luz quando o mouse sai do canvas
        if (!isInside && isOn) {
            // Reduzir exitFade gradualmente para criar efeito de fade out
            setExitFade(prev => Math.max(0, prev - delta * 1.5));
            
            // Quando estiver completamente apagado, então desliga oficialmente
            if (exitFade < 0.05) {
                setIsOn(false);
                setExitFade(1.0); // Reseta para o próximo uso
            }
        } else if (isInside) {
            // Quando o mouse volta para o canvas, restaura o exitFade
            setExitFade(1.0);
        }
    });

    return (
        <>
            {/* Área de clique maior para facilitar a interação */}
            <mesh 
                ref={clickAreaRef} 
                onClick={toggleLight}
            >
                <sphereGeometry args={[5, 32, 32]} /> {/* Aumentado de 3 para 5 */}
                <meshBasicMaterial transparent opacity={0.0} />
            </mesh>
            
            <directionalLight 
                position={[5, 5, 5]}
                intensity={2}
                target={modelRef.current || undefined}
            />
            
            <group ref={modelRef}>
                <primitive object={scene} scale={0.08} />
                
                {/* Adicione esta nova luz apenas para iluminar o modelo da lanterna */}
                <pointLight
                    intensity={2.5}
                    distance={1.5} // Curta distância - só para iluminar o modelo
                    decay={1.0}
                    color="#e0ccff"
                    // Esta luz não varia com isOn, sempre ilumina o modelo
                />
                
                {/* Resto das luzes permanecem para o efeito de iluminação */}
                <spotLight
                    ref={lightRef}
                    intensity={isOn ? baseIntensity : 0}
                    angle={0.2}
                    penumbra={0.8}
                    distance={35}
                    decay={1.5}
                    castShadow
                    color="#e0ccff"
                />
                
                <pointLight 
                    ref={modelLightRef}
                    intensity={0.01}
                    distance={isOn ? 5 : 3}
                    decay={1.5}
                    color="#e0ccff"
                />
            </group>
            
            <object3D ref={targetRef} />
            
            {/* Dica para o usuário */}
            <Html position={[0, 0, 0]} center>
                <div 
                    className="flex flex-col items-center text-soft-white p-2 rounded whitespace-nowrap" 
                    style={{ 
                        opacity: htmlOpacity * 0.8,
                        transition: 'opacity 0.3s ease-in-out' // Adicionado para suavidade adicional
                    }}
                >
                    <p className="text-lg mb-4">This is the closest representation of me.</p>
                    <strong className="text-xl mb-8">Light it up!</strong>
                    <img src="/assets/images/tap.svg" alt="Tap" className="h-16 w-auto animate-float" />
                </div>
            </Html>
        </>
    )
}

function BackgroundMeme({ cardRef, containerRef, canvasLoaded }: { 
  cardRef: React.RefObject<HTMLDivElement|null>,
  containerRef: React.RefObject<HTMLDivElement|null>,
  canvasLoaded: boolean
}) {
  const { viewport } = useThree();
  const texture = useLoader(THREE.TextureLoader, '/assets/images/gigachad.jpeg');
  const [size, setSize] = useState({ width: viewport.width, height: viewport.height });
  const [position, setPosition] = useState([0, 0, -1]);
  
  useEffect(() => {
    if (cardRef?.current && containerRef.current) {
      const cardRect = cardRef.current.getBoundingClientRect();
      const canvasRect = containerRef.current.getBoundingClientRect();
      
      // Calcula a proporção do tamanho do card em relação ao canvas
      const scaleX = cardRect.width / canvasRect.width;
      const scaleY = cardRect.height / canvasRect.height;
      
      // Define o tamanho do plano proporcional ao card
      setSize({
        width: viewport.width * scaleX - 0.1,
        height: viewport.height * scaleY - 0.1,
      });
      
      // Centraliza o plano (sem offset porque o card está centralizado no canvas)
      setPosition([0, 0, -1]);
    }
  }, [cardRef, viewport, containerRef]);
  
  // Se o canvas não estiver pronto, não renderize a imagem
  if (!canvasLoaded) {
    return (
      <mesh position={new THREE.Vector3(position[0], position[1], position[2])}>
        <planeGeometry args={[size.width, size.height]} />
        <meshBasicMaterial color="black" />
      </mesh>
    );
  }
  
  // Quando estiver carregado, renderize a imagem com material que responde à luz
  return (
    <mesh receiveShadow position={new THREE.Vector3(position[0], position[1], position[2])}>
      <planeGeometry args={[size.width, size.height]} />
      <meshPhongMaterial  // Alterado de meshStandardMaterial para meshPhongMaterial
        map={texture} 
        reflectivity={0.1}  // Leve reflexão
        color="#e7d6ff"   // Cinza um pouco mais claro
      />
    </mesh>
  );
}