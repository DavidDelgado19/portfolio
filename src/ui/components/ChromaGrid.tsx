import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import "../../styles/ChromaGrid.css"

export interface ChromaItem {
  title: string;
  icon: string;
  text: string;
  imageGradient?: string;
  borderColor?: string;
  cardGradient?: string;
  techs?: Array<{ name: string; icon: string }>;
}

export interface ChromaGridProps {
  items: ChromaItem[];
  isInView?: boolean;
  radius?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
}

type SetterFn = (v: number | string) => void;

export const ChromaGrid: React.FC<ChromaGridProps> = ({
  items,
  isInView = false,
  radius = 350,
  damping = 0.5,
  fadeOut = 0.8,
  ease = "power3.out",
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const setX = useRef<SetterFn | null>(null);
  const setY = useRef<SetterFn | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, "--x", "px") as SetterFn;
    setY.current = gsap.quickSetter(el, "--y", "px") as SetterFn;
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true,
    });
  };

  const handleMove = (e: React.PointerEvent) => {
    const r = rootRef.current!.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  const gridLayout = (() => {
    let classes = ""
    switch(items.length) {
      case 1: classes = "grid-cols-1 grid-rows-1"; break;
      case 2: classes = "grid-cols-1 grid-rows-2"; break;
      case 3: classes = "grid-cols-2 grid-rows-2"; break;
      case 4: classes = "grid-cols-2 grid-rows-2"; break;
    }
    return classes
  })()

  return (
    <div
      ref={rootRef}
      className={`choma-grid relative w-full h-full grid ${gridLayout} justify-stretch gap-3 max-w-6xl`}
      style={{
        "--r": `${radius}px`,
      } as React.CSSProperties }
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {items.map((card, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{
            delay: idx * 0.25,
            duration: 0.5,
            type: 'spring',
            stiffness: 80,
          }}
          className={`chroma-card group relative flex flex-col w-full min-w-90 h-auto overflow-hidden border-2 rounded-xl` + (items.length === 3 && idx === 2 ? " col-span-2" : "")}
          style={{
            background: card.cardGradient || "transparent",
            borderColor: card.borderColor || "transparent",
          } as React.CSSProperties }
        >
          <div className="relative flex z-1 flex-1 bg-transparent transition-colors ease-in-out">
            <div 
              className="flex-2 group-hover:flex-[3] relative flex justify-center items-center h-full p-1 transition-all duration-300"
              style={{
                background: card.imageGradient || "transparent",
              } as React.CSSProperties }
            >
              <img src={card.icon} alt={card.icon} className="my-auto w-full h-auto max-w-24 object-contain scale-80 group-hover:scale-100 transition-transform" />

              {/* SHINY ICONS */}
              {[
                { top: '10%', left: '15%' },
                { top: '20%', right: '25%' },
                { bottom: '28%', right: '8%' },
                { bottom: '22%', left: '22%' },
                { bottom: '8%', left: '50%' },
              ].map((position, idx) =>
                <div 
                  key={idx}
                  className="absolute size-auto z-1 opacity-0 transition-opacity duration-800 group-hover:opacity-20"
                  style={{
                    ...(position.top !== undefined ? { top: position.top } : null),
                    ...(position.left !== undefined ? { left: position.left } : null),
                    ...(position.bottom !== undefined ? { bottom: position.bottom } : null),
                    ...(position.right !== undefined ? { right: position.right } : null),
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 256 256"><path fill="currentColor" d="M240 128a15.79 15.79 0 0 1-10.5 15l-63.44 23.07L143 229.5a16 16 0 0 1-30 0l-23.06-63.44L26.5 143a16 16 0 0 1 0-30l63.44-23.06L113 26.5a16 16 0 0 1 30 0l23.07 63.44L229.5 113a15.79 15.79 0 0 1 10.5 15"/></svg>
                </div>
              )}
            </div>
            <div className="flex-6 flex flex-col p-4">
              <h3 className="text-soft-white text-xl font-bold mb-4">{card.title}</h3>
              <p className="text-sm font-normal text-soft-white mb-6">{card.text}</p>
              <div className="flex space-x-2 mt-auto">
                {card.techs?.map((tech, techIdx) => (
                  <div 
                    key={techIdx} 
                    className="grid place-items-center size-10 p-2 rounded-lg bg-soft-white/30 scale-90 group-hover:shadow-xl group-hover:shadow-soft-white/20 group-hover:scale-100 transition-all ease-in-out duration-500"
                    style={{ transitionDelay: `${techIdx * 75}ms` } as React.CSSProperties }
                    title={tech.name}
                  >
                    <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
};

export default ChromaGrid;
