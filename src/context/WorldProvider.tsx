import React, { createContext, useEffect, useState, useRef, useContext } from "react";
import projects from "../assets/data/projects.json";

type WorldContextType = {
    targetOffsetX: number;
    worldSection: number;
    moveLeft: () => void;
    moveRight: () => void;
    isLeftKeyPressed: boolean;
    isRightKeyPressed: boolean;
    isLeftZoneActive: boolean;
    isRightZoneActive: boolean;
    setIsRightZoneActive: (active: boolean) => void;
    setIsLeftZoneActive: (active: boolean) => void;
}

const WorldContext = createContext<WorldContextType | null>(null)

const SCREEN_WIDTH = window.innerWidth; // Largura total da tela

export function WorldProvider({ children } : { children: React.ReactNode}) {
    // A posição alvo do deslocamento do mundo
  const [targetOffsetX, setTargetOffsetX] = useState<number>(0);
  const [worldSection, setWorldSection] = useState<number>(0);
  const animationFrame = useRef<number | null>(null);

  const [isLeftKeyPressed, setIsLeftKeyPressed] = useState(false);
  const [isRightKeyPressed, setIsRightKeyPressed] = useState(false);
  const [isLeftZoneActive, setIsLeftZoneActive] = useState(false);
  const [isRightZoneActive, setIsRightZoneActive] = useState(false);

  // Handlers para ativar/desativar as teclas pressionadas
  const handleKeyDown = (event: KeyboardEvent) => {
    // A seta direita está a ser pressionada e a secção atual não é a última
    if(event.key === 'ArrowRight' && worldSection < projects.length - 1) {
      setIsRightKeyPressed(true)
      setTimeout(() => setIsRightKeyPressed(false), 200)
      moveRight()
    }
    // A seta esquerda está a ser pressionada e a secção atual não é a primeira
    if(event.key === 'ArrowLeft' && worldSection > 0) {
      setIsLeftKeyPressed(true)
      setTimeout(() => setIsLeftKeyPressed(false), 200)
      moveLeft()
    }
  }

  const moveLeft = () => {
    const newTarget = -1 * (worldSection - 1) * SCREEN_WIDTH;
    if (newTarget !== targetOffsetX) {
      setTargetOffsetX(newTarget)
      setWorldSection(prev => prev - 1)
    }
  }

  const moveRight = () => {
    const newTarget = -1 * (worldSection + 1) * SCREEN_WIDTH;
    if (newTarget !== targetOffsetX) {
      setTargetOffsetX(newTarget)
      setWorldSection(prev => prev + 1)
    }
  }

  // Executado a cada frame de animação
  const update = () => {
    animationFrame.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    animationFrame.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
    };
  }, [targetOffsetX]);

  return (
    <WorldContext.Provider value={{
        targetOffsetX,
        worldSection,
        moveLeft,
        moveRight,
        isLeftKeyPressed,
        isRightKeyPressed,
        isLeftZoneActive,
        isRightZoneActive,
        setIsRightZoneActive,
        setIsLeftZoneActive,
    }}>
        {children}
    </WorldContext.Provider>
  )
}

export const useWorld = () => {
    const context = useContext(WorldContext);
    if (!context) {
        throw new Error("useWorld must be used within a WorldProvider");
    }
    return context;
}