import { motion, useMotionValue, useTransform } from "motion/react"
import { AnimatePresence } from "motion/react"
import ThreeCanvas from "../ui/components/ThreeCanvas"
import { useEffect, useRef, useState } from "react";
import Navbar from "../ui/components/Navbar";


export default function Home() {
    
    /*const {
        targetOffsetX,
        worldSection,
        moveLeft,
        moveRight,
        isLeftKeyPressed,
        isRightKeyPressed,
        isLeftZoneActive,
        isRightZoneActive,
        setIsLeftZoneActive,
        setIsRightZoneActive,
    } = useWorld();*/

    const [menuOpen, setMenuOpen] = useState(true);
      const [blobClicked, setBlobClicked] = useState(false);
      const reopenDelay = useRef<number>(0);
      const cardRef = useRef<HTMLDivElement>(null);
    
      const mouseX = useMotionValue(0);
      const mouseY = useMotionValue(0);
    
      const rotateX = useTransform(mouseY, [0, 1], [-3, 3]);
      const rotateY = useTransform(mouseX, [0, 1], [3, -3]);
    
    useEffect(() => {
        const card = cardRef.current;
    
        const handleMouseMove = (event: MouseEvent) => {
          if (!card) return;
          const { left, top, width, height } = card!.getBoundingClientRect();
          const x = (event.clientX - left) / width;
          const y = (event.clientY - top) / height;
    
          mouseX.set(x);
          mouseY.set(y);
        }
    
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [menuOpen]);
    
    useEffect(() => {
        const handleScreenClick = () => {
          if(!menuOpen && Date.now() - reopenDelay.current > 500) {
            setBlobClicked(true)
          }
        }
        
        document.addEventListener('click', handleScreenClick)
        return () => document.removeEventListener('click', handleScreenClick)
      }, [menuOpen])
    
      const handleCloseMenu = () => {
        setMenuOpen(false)
        reopenDelay.current = Date.now()
      }
    
      const cardVariants = {
        hidden: {
          opacity: 0,
          scale: 0.9,
          y: 80,
          transition: { duration: 1, delay: 0.5, ease: 'easeOut' },
        },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 1, delay: 0.5, ease: 'easeOut' },
        },
        exit: {
          opacity: 0,
          scale: 0.9,
          y: 60,
          transition: { duration: 0.6, ease: 'easeOut' },
        }
    }

    return (
        <div className="relative h-screen overflow-hidden">
      
            {/* CENA 3D */}
            <div className="absolute inset-0 z-0">
                <ThreeCanvas menuOpen={menuOpen} />
            </div>

            {/* BLOB PINGING */}
            <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                {!menuOpen && (
                    <AnimatePresence>
                        {!blobClicked && (
                            <motion.div 
                                key='tap'
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                className='flex flex-col items-center justify-center space-y-4' 
                            >
                                <div>
                                    <div className='size-12 bg-soft-white/20 rounded-full animate-custom-ping absolute' />
                                    <div className='size-12 bg-soft-white rounded-full relative z-10 animate-scale-pulse' />
                                </div>
                                <p className='text-lg font-light animate-pulse'>Tap to explore</p>  
                            </motion.div>
                        )}

                        {blobClicked && (
                            <motion.div 
                                key='ping'
                                initial={{ scale: 1, opacity: 0.4 }}
                                animate={{ scale: 12, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6, ease: [0.17, 0.67, 0.37, 1] }}
                                className='absolute top-1/2 left-1/2 transform -translate-1/2 size-12 bg-soft-white/40 rounded-full'
                                onAnimationComplete={() => {
                                    setMenuOpen(true)
                                    setBlobClicked(false)
                                }}
                            />
                        )}
                    </AnimatePresence>
                )}
            </div>

            {/* HEADER with NAVBAR */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.header 
                        className='absolute inset-0 left-1/2 -translate-x-1/2 h-24 z-5 w-full'
                        initial={{ y: -40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -40, opacity: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                        <Navbar header={false} />
                    </motion.header>
                )}
            </AnimatePresence>
            
            <div className='absolute top-1/2 left-1/2 -translate-1/2 perspective-[1000px]'>
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div 
                            ref={cardRef}
                            initial='hidden'
                            exit='exit'
                            animate='visible'
                            variants={cardVariants}
                            style={{ rotateX, rotateY }}
                            className="transform-style-preserve-3d max-w-120 max-h-90 w-full h-full p-6 bg-white/5 backdrop-blur-md rounded-xl border-2 border-white/10 shadow-2xl shadow-black/20"
                        >
                            <div className="flex flex-col items-center justify-center text-center h-full">
                                <h1 className='text-4xl font-semibold text-soft-white mb-8'>👋 Hey, I'm David</h1>
                                <h2 className='text-lg font-normal text-soft-white mb-4'>Building cool stuff for the web.</h2>
                                <p className='text-md font-light text-pale-white mb-8'>From interfaces to infrastructure, I build with passion and dedication.</p>
                                <div className="px-6 py-2 rounded-[100px] bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-md shadow-inner shadow-black/20 border border-white/20">
                                    <button className='text-md font-normal text-soft-white cursor-pointer'>
                                        <div className="flex items-center gap-3">
                                            Want to see what I can do?
                                            <i className="fa-solid fa-arrow-down-long" />
                                        </div>
                                    </button>
                                </div>
                            </div>
                            <button 
                                className='absolute top-2 right-5 cursor-pointer' 
                                onClick={handleCloseMenu}
                            >
                                <i className="fa-solid fa-window-minimize text-soft-white" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        {/* Navigation Buttons */}
      {/*<NavigationButtons
        moveRight={moveRight}
        moveLeft={moveLeft}
        isLeftKeyPressed={isLeftKeyPressed}
        isRightKeyPressed={isRightKeyPressed}
        isLeftZoneActive={isLeftZoneActive}
        isRightZoneActive={isRightZoneActive}
      />*/}

      {/* Projects */}
      {/*<Projects
        projects={projects}
        worldSection={worldSection}
        worldOffsetX={targetOffsetX}
      />*/}
        </div>
    )
}