import { useEffect, useRef } from "react";


export default function MagicBento({ children } : { children: React.ReactNode}) {
    
    const gridRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handlePointerMove = (e: MouseEvent) => {
            if (!gridRef.current) return;
            const cards = gridRef.current.querySelectorAll('.bento-grid-card');
            
            const spotlightRadius = 500;
            const proximity = spotlightRadius * 0.5;
            const fadeDistance = spotlightRadius * 0.8;
            
            cards.forEach(card => {
                const el = card as HTMLElement;
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                // Distância do ponteiro ao centro do card, menos metade do tamanho do card
                // Isso faz com que a luz apareça assim que o ponteiro se aproxima do card
                const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY) - 
                                Math.max(rect.width, rect.height) / 2;
                const effectiveDistance = Math.max(0, distance);
                
                let glowIntensity = 0;
                if (effectiveDistance <= proximity) {
                    glowIntensity = 1;
                } else if (effectiveDistance <= fadeDistance) {
                    glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
                }
                
                updateCardGlow(
                    el,
                    e.clientX,
                    e.clientY,
                    glowIntensity,
                    spotlightRadius
                );
                
                el.classList.toggle('bento-glow', glowIntensity > 0);
            });
        };
        
        const handlePointerLeave = () => {
            if (!gridRef.current) return;
            gridRef.current.querySelectorAll('.bento-grid-card').forEach(card => {
                (card as HTMLElement).style.setProperty('--glow-intensity', '0');
                card.classList.remove('bento-glow');
            });
        };

        const grid = gridRef.current;
        grid?.addEventListener('pointermove', handlePointerMove);
        grid?.addEventListener('pointerleave', handlePointerLeave);

        return () => {
            grid?.removeEventListener('pointermove', handlePointerMove);
            grid?.removeEventListener('pointerleave', handlePointerLeave);
        };
    }, []);

    return (
        <div ref={gridRef} className='grid grid-rows-11 grid-cols-9 gap-4 mx-auto responsive-width h-310'>
            {children}
        </div>
    )
}

const updateCardGlow = (
  card: HTMLElement,
  mouseX: number,
  mouseY: number,
  intensity: number,
  radius: number
) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;
  
  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', intensity.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};