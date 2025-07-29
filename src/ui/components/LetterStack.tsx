import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef, useState } from "react";

interface Letter {
    id: number;
    avatar: string;
    name: string;
    role: string;
    message: string;
    stamp?: { src: string; top?: number; bottom?: number; left?:number; right?: number; size?: number; };
    sticker?: { src: string; top?: number; bottom?: number; left?:number; right?: number; size?: number; }; 
}

interface LetterStackProps {
    items: Letter[];
    cardDimensions: { width: number; height: number; };
    animationConfig?: { stiffness?: number; damping?: number; };
}

export default function LetterStack({ items, cardDimensions, animationConfig } : LetterStackProps) {

    const [ letters, setLetters ] = useState(items)
    const dragRef = useRef<HTMLDivElement>(null)

    const activeLetter = letters[letters.length - 1]

    const handleNextLetter = (id: number) => {
        setLetters(prevLetters => {
            const updatedLetters = [...prevLetters]
            const index = updatedLetters.findIndex(letter => letter.id === id)
            const card = updatedLetters.splice(index, 1)[0]
            updatedLetters.unshift(card)
            return updatedLetters
        })
    }

    return (
        <div 
            ref={dragRef}
            className="relative perspective-midrange"
            style={{
                width: cardDimensions.width,
                height: cardDimensions.height,
            }}
        >
            {letters.map((
                { id, name, role, avatar, message, stamp, sticker }, 
                index
            ) => (
                <LetterDragger
                    key={id}
                    dragConstraintsRef={dragRef}
                    sensitivity={200}
                    onNextLetter={() => handleNextLetter(id)}
                >
                    <motion.div 
                        className="flex flex-col items-center gap-y-6 p-8 overflow-hidden rounded-lg border-2 border-soft-white/30 object-contain"
                        animate={{
                            rotateZ: (items.length - index - 1) * 4,
                            scale: 1 + index * 0.05 - (items.length - 1) * 0.05,
                            transformOrigin: "90% 90%",
                            zIndex: items.length - index,
                            backgroundImage: `url(/assets/images/calcivision/envelope.png), url(/assets/images/paper_texture.jpg)`,
                            backgroundBlendMode: "multiply"
                        }}
                        style={{
                            width: cardDimensions.width,
                            height: cardDimensions.height,
                            filter: id === activeLetter.id ? "brightness(1)" : "brightness(0.8)",
                        }}
                    >
                        <div className="absolute left-1/2 top-10 -translate-x-1/2 size-24 rounded-full overflow-hidden shadow-lg bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center">
                            <img
                                src={avatar || "/assets/images/gigachad.jpeg"}
                                alt={name}
                                className="w-full h-full object-cover"
                                draggable={false}
                            />
                        </div>
                        <div className="flex flex-col items-center mt-34 font-caveat">
                            <h4 className="text-2xl font-bold text-black">{name}</h4>
                            <span className="text-lg font-semibold text-gray-900 mb-4">{role}</span>
                            <blockquote className="text-center text-gray-800 text-lg font-normal max-w-[90%] leading-6">
                                {message}
                            </blockquote>
                        </div>

                        {stamp && (
                            <div 
                                className="absolute -z-1 opacity-50"
                                style={{
                                    ...(stamp.top !== undefined ? { top: stamp.top } : {}),
                                    ...(stamp.bottom !== undefined ? { bottom: stamp.bottom } : {}),
                                    ...(stamp.left !== undefined ? { left: stamp.left } : {}),
                                    ...(stamp.right !== undefined ? { right: stamp.right } : {}),
                                }}
                            >
                                <img 
                                    src={stamp.src}
                                    alt="Stamp" 
                                    className="h-auto object-contain"
                                    style={{ width: stamp.size || 100 }}
                                />
                            </div>
                        )}

                        {sticker && (
                            <div 
                                className="absolute top-25 right-10 p-3 rounded-full overflow-hidden bg-gray-800/5 border border-gray-400/5"
                                style={{
                                    ...(sticker.top !== undefined ? { top: sticker.top } : {}),
                                    ...(sticker.bottom !== undefined ? { bottom: sticker.bottom } : {}),
                                    ...(sticker.left !== undefined ? { left: sticker.left } : {}),
                                    ...(sticker.right !== undefined ? { right: sticker.right } : {}),
                                }}
                            >
                                <img 
                                    src={sticker.src}
                                    alt="Sticker" 
                                    className="h-auto object-contain -rotate-10"
                                    style={{ width: sticker.size || 50 }}
                                />
                                <div className="absolute inset-0 pointer-events-none">
                                    <div className="w-full h-full sticker-shine" />
                                </div>
                            </div>
                        )}
                    </motion.div>
                </LetterDragger>
            ))}
        </div>
    )
}

interface LetterDraggerProps {
    children: React.ReactNode;
    dragConstraintsRef: React.RefObject<HTMLDivElement | null>;
    sensitivity?: number;
    onNextLetter: () => void;
}

function LetterDragger({ children, dragConstraintsRef, sensitivity=100, onNextLetter } : LetterDraggerProps) {
    
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const rotateX = useTransform(x, [-100, 100], [20, -20])
    const rotateY = useTransform(y, [-100, 100], [-20, 20])
    const [isClickAnimating, setIsClickAnimating] = useState(false)

    const handleDragEnd = (_: never, info: { offset: { x: number, y: number } }) => {
        if(Math.abs(info.offset.x) > sensitivity || Math.abs(info.offset.y) > sensitivity) {
            onNextLetter()
        } else {
            x.set(0)
            y.set(0)
        }
    }
    
    const handleClick = async () => {
        if(isClickAnimating) return
        setIsClickAnimating(true)
        await new Promise(resolve => setTimeout(resolve, 200))
        setIsClickAnimating(false)
        onNextLetter()
    }

    return (
        <motion.div
            className="absolute cursor-grab"
            style={{ x, y, rotateX, rotateY }}
            animate={isClickAnimating ? { y: 150 } : { y: 0 }}
            transition={{ duration: 0.2, ease: 'easeIn' }}
            drag
            dragConstraints={dragConstraintsRef}
            dragElastic={0.3}
            whileTap={{ cursor: "grabbing" }}
            onDragEnd={handleDragEnd}
            onClick={handleClick}
        >
            {children}
        </motion.div>
    )
}