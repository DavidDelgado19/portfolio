import { useEffect, useRef, useState } from "react";
import Footer from "../ui/components/Footer";
import Navbar from "../ui/components/Navbar";
import CalciVision from "./projects/CalciVision";
import Nomada from "./projects/Nomada";
import GeneralServices from "./projects/GeneralServices";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { useSearchParams } from "react-router-dom";

export default function Projects() {
    
    const swiperInstance = useRef<SwiperCore|null>(null)
    const swiperRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const [isTransitioning, setIsTransitioning] = useState<boolean>(false)

    const [activeProject, setActiveProject] = useState<number>(0)
    const [lateralZones, setLateralZones] = useState({ left: false, right: false })
    const [swiperTranslate, setSwiperTranslate] = useState<number>(0)
    const [transitionDuration, setTransitionDuration] = useState<number>(0)

    const projects = [ 
        {
            name: "CalciVision",
            component: CalciVision,
            icon: "/assets/icons/heart.png",
        },
        {
            name: "Nomada",
            component: Nomada,
            icon: "/assets/icons/compass.png",
        },
        {
            name: "Arcadia",
            component: Nomada,
            icon: "/assets/icons/game.png",
        },
    ]

    const [searchParams, setSearchParams] = useSearchParams({ slide: projects[0].name })

    useEffect(() => {
        const slideName = searchParams.get('slide')
        const slideIdx = projects.findIndex(p => p.name === slideName)
        if(slideIdx === -1) setSearchParams({ slide: projects[0].name })
        if(swiperInstance.current?.activeIndex !== slideIdx) {
            swiperInstance.current?.slideTo(slideIdx)
        }
    }, [searchParams])

    const ActiveProjectContent = projects[activeProject].component.Content
    const ActiveProjectMockup = projects[activeProject].component.Mockup

    const handleSwiperWheel = (event: React.WheelEvent<HTMLDivElement>) => {
        return
        if(isTransitioning) {
            event.preventDefault()
            return
        }
        if(contentRef.current && event.deltaY > 20) {
            setIsTransitioning(true)
            contentRef.current.scrollIntoView({ behavior: 'smooth' })
            setTimeout(() => setIsTransitioning(false), 500)
        }
    }

    const handleContentWheel = (event: React.WheelEvent<HTMLDivElement>) => {
        return
        if(isTransitioning) {
            event.preventDefault()
            return
        }
        if(swiperRef.current && event.deltaY < 0 && contentRef.current && contentRef.current.scrollTop === 0) {
            setIsTransitioning(true)
            swiperRef.current.scrollIntoView({ behavior: 'smooth' })
            setTimeout(() => setIsTransitioning(false), 500)
        }
    }

    return (
        <main className="relative h-screen">
            {/* HEADER with NAVBAR */}
            <Navbar extraBgColor={false} />

            {/* SWIPER NAVIGATION */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-5 flex items-center rounded-lg bg-gray-900 border-2 border-soft-white/10 p-2 shadow-lg z-5">
                <button 
                    className={`p-1 mx-1 ${activeProject === 0 ? "opacity-40 cursor-auto" : "opacity-100 cursor-pointer"}`}
                    onClick={() => swiperInstance.current?.slidePrev()}
                >
                    <i className="fa-solid fa-chevron-left" />
                </button>
                <div className="h-6 w-[2px] mx-2 rounded-full bg-soft-white/40" />
                <div className="flex items-center gap-3 mx-2">
                    {projects.map(({ name, icon }, idx) => (
                        <button 
                            key={idx} 
                            className={`size-8 p-1 rounded-lg cursor-pointer transition-all duration-300 ${activeProject === idx ? "ring-2 ring-soft-white bg-gradient-to-tr bg-red-500 from-red-500 to-purple-500 scale-105 shadow-lg" : "ring-transparent bg-red-500 opacity-60 hover:opacity-100"}`}
                            onClick={() => {
                                setActiveProject(idx)
                                swiperInstance.current?.slideTo(idx)
                            }}
                        >
                            <img src={icon} alt={name} />
                        </button>
                    ))}
                </div>
                <div className="h-6 w-[2px] mx-2 rounded-full bg-soft-white/40" />
                <button 
                    className={`p-1 mx-1 ${activeProject === projects.length - 1 ? "opacity-40 cursor-auto" : "opacity-100 cursor-pointer"}`}
                    onClick={() => swiperInstance.current?.slideNext()}
                >
                    <i className="fa-solid fa-chevron-right" />
                </button>
            </div>

            {/* PROJECT SWIPER */}
            <div ref={swiperRef} onWheel={handleSwiperWheel}>
                <Swiper 
                    onSwiper={swiper => (swiperInstance.current = swiper)} // Inicializar a intância do Swiper
                    onSlideChange={swiper => {
                        setActiveProject(swiper.activeIndex)
                        setSearchParams({ slide: projects[swiper.activeIndex].name })
                    }}
                    className="relative w-full h-full"
                    touchRatio={1}
                    resistance={true}
                    resistanceRatio={0}
                    speed={1200}
                    nested={true}
                    onSetTranslate={(_, translate) => setSwiperTranslate(translate)}
                    onSetTransition={(_, duration) => setTransitionDuration(duration)}
                >
                    {projects.map((ProjectObj, idx) => (
                        <SwiperSlide key={idx}>
                            <ProjectObj.component.Slide />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* MOCKUP CANVAS */}
            {ActiveProjectMockup && <ActiveProjectMockup swiperTranslate={swiperTranslate} transitionDuration={transitionDuration} />}

            {/* PROJECT CONTENT */}
            {ActiveProjectContent && (
                <div ref={contentRef} onWheel={handleContentWheel}>
                    <ActiveProjectContent />
                </div>
            )}

            {/* NAVIGATION BUTTONS */}
            <motion.button 
                className="absolute left-0 top-[calc(6rem+(100%-6rem)/2)] -translate-y-1/2 size-15 bg-red-500 grid place-items-center rounded-full cursor-pointer z-1"
                /*onClick={() => setActiveProject(prev => (prev - 1 + 3) % 3)}*/
                initial={{ opacity: 0.8, scale: 1 }}
                whileHover={{ scale: 1.2, opacity: 1 }}
                animate={{ 
                    opacity: lateralZones.left ? 1 : 0.8,
                    x: lateralZones.left ? 20 : -60,
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                    scale: { type: "spring", stiffness: 200, damping: 10 },
                    opacity: { duration: 0.2 },
                    x: { ease: 'easeOut', duration: 0.2 },
                }}
            >
                <i className="fa-solid fa-arrow-left fa-xl text-soft-white" />
            </motion.button>
            <motion.button 
                className="absolute right-0 top-[calc(6rem+(100%-6rem)/2)] -translate-y-1/2 size-15 bg-red-500 grid place-items-center rounded-full cursor-pointer z-1"
                /*onClick={() => setActiveProject(prev => (prev + 1 + 3) % 3)}*/
                initial={{ opacity: 0.8, scale: 1 }}
                whileHover={{ scale: 1.2, opacity: 1 }}
                animate={{ 
                    opacity: lateralZones.right ? 1 : 0.8,
                    x: lateralZones.right ? -20 : 60,
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                    scale: { type: "spring", stiffness: 200, damping: 10 },
                    opacity: { duration: 0.2 },
                    x: { ease: 'easeOut', duration: 0.2 },
                }}
            >
                <i className="fa-solid fa-arrow-right fa-xl text-soft-white" />
            </motion.button>

            {/* Invisible areas to detect the mouse pointer */}
            <div
                className="absolute left-0 top-0 h-screen w-[10vw]"
                onMouseEnter={() => setLateralZones({ left: true, right: false })}
                onMouseLeave={() => setLateralZones({ left: false, right: false })}
            />
            <div
                className="absolute right-0 top-0 h-screen w-[10vw]"
                onMouseEnter={() => setLateralZones({ left: false, right: true })}
                onMouseLeave={() => setLateralZones({ left: false, right: false })}
            />

            <div className="flex gap-2">
                <button 
                    className="p-2 bg-soft-white text-black cursor-pointer" 
                    onClick={() => swiperInstance.current?.slidePrev()}
                    aria-label="Previous Project"
                >
                    Previous Project
                </button>
                <button 
                    className="p-2 bg-soft-white text-black cursor-pointer" 
                    onClick={() => swiperInstance.current?.slideNext()}
                    aria-label="Next Project"
                >
                    Next Project
                </button>
            </div>

            {/* FOOTER SECTION */}
            <section className='relative w-full mt-32 pt-32'>
                <Footer />
            </section>
        </main>
    )
}
