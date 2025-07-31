import { useEffect, useRef, useState } from "react";
import Footer from "../ui/components/Footer";
import Navbar from "../ui/components/Navbar";
import CalciVision from "./projects/CalciVision";
import Nomada from "./projects/Nomada";
import Arcadia from "./projects/Arcadia";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { useSearchParams } from "react-router-dom";

interface ProjectComponentModule {
    (): null;
    Slide: (props: {
        contentRef: React.RefObject<HTMLDivElement | null>;
        mainColor?: string;
    }) => React.ReactNode;
    Content: (props: {
        mainColor?: string;
        textGradientClass?: string;
    }) => React.ReactNode;
    Mockup: (props: {
        swiperTranslate: number;
        transitionDuration: number;
    }) => React.ReactNode;
}

interface Project {
    name: string,
    component: ProjectComponentModule,
    icon: string,
    image: string,
    mainColor?: string,
    textGradientClass?: string,
}

export default function Projects() {
    
    const swiperInstance = useRef<SwiperCore|null>(null)
    const swiperRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    const [activeProject, setActiveProject] = useState<number>(0)
    const [lateralZones, setLateralZones] = useState({ left: false, right: false })
    const [swiperTranslate, setSwiperTranslate] = useState<number>(0)
    const [transitionDuration, setTransitionDuration] = useState<number>(0)

    const projects: Project[] = [ 
        {
            name: "CalciVision",
            component: CalciVision,
            icon: "/assets/icons/heart.png",
            image: "/assets/images/calcivision/heart-technology-net.png",
            mainColor: "red-500",
            textGradientClass: "text-gradient-red-purple",
        },
        {
            name: "Nomada",
            component: Nomada,
            icon: "/assets/icons/compass.png",
            image: "/assets/images/nomada/mountains-trip.jpg",
            mainColor: "green-500",
            textGradientClass: "text-gradient-green-purple",
        },
        {
            name: "Arcadia",
            component: Arcadia,
            icon: "/assets/icons/game.png",
            image: "/assets/images/arcadia/gaming-background2.jpg",
            mainColor: "blue-500",
            textGradientClass: "text-gradient-blue-purple",
        }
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
                            className={`size-8 p-1 rounded-lg cursor-pointer transition-all duration-800 ${activeProject === idx ? `ring-2 ring-soft-white bg-gradient-to-tr bg-${projects[activeProject].mainColor} from-${projects[activeProject].mainColor} to-purple-500 scale-105 shadow-lg` : `ring-transparent bg-${projects[activeProject].mainColor} opacity-60 hover:opacity-100`}`}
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
            <div ref={swiperRef}>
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
                            {/* PROJECT SLIDE */}
                            <ProjectObj.component.Slide 
                                contentRef={contentRef} 
                                mainColor={ProjectObj.mainColor}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* MOCKUP CANVAS */}
            {ActiveProjectMockup && <ActiveProjectMockup swiperTranslate={swiperTranslate} transitionDuration={transitionDuration} />}

            {/* PROJECT CONTENT */}
            {ActiveProjectContent && (
                <div ref={contentRef}>
                    <ActiveProjectContent 
                        mainColor={projects[activeProject].mainColor}        
                        textGradientClass={projects[activeProject].textGradientClass} 
                    />
                </div>
            )}

            {/* NAVIGATION BUTTONS */}
            <motion.button 
                className={`absolute left-0 top-[calc(6rem+(100%-6rem)/2)] -translate-y-1/2 size-15 bg-${projects[activeProject].mainColor} grid place-items-center rounded-full cursor-pointer z-1`}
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
                className={`absolute right-0 top-[calc(6rem+(100%-6rem)/2)] -translate-y-1/2 size-15 bg-${projects[activeProject].mainColor} grid place-items-center rounded-full cursor-pointer z-1`}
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

            {/* BOTTOM PROJECT NAVIGATION */}
            <div className="responsive-width mx-auto h-32 flex items-stretch rounded-2xl border-2 border-soft-white/20 shadow overflow-hidden">
                <ProjectsNavigationButton 
                    swiperInstance={swiperInstance} 
                    direction='previous' 
                    activeProject={activeProject}
                    projects={projects} 
                />
                <div className="grow-[8] relative h-full">
                    <div className="absolute inset-0 z-3 h-full grid place-items-center">
                        <div className="relative w-fit rounded-full px-4 py-2 border-2 border-soft-white/20 overflow-hidden">
                            <div className="absolute inset-0 backdrop-blur-lg z-0 rounded-full" />
                            <h4 className="relative z-10 text-soft-white text-3xl font-semibold">{projects[activeProject].name}</h4>
                        </div>
                    </div>
                    
                    <img 
                        src={projects[activeProject].image}
                        alt={projects[activeProject].name}
                        className="object-cover object-right w-full h-full"
                        style={{ maskImage: "linear-gradient(to right, transparent 5%, white 50%, transparent 95%)" }}
                    />
                    <div className="absolute inset-0 bg-black/40 z-2 transition-colors" />
                </div>
                <ProjectsNavigationButton 
                    swiperInstance={swiperInstance} 
                    direction='next' 
                    activeProject={activeProject}
                    projects={projects} 
                />
            </div>

            {/* FOOTER SECTION */}
            <section className='relative w-full mt-32 pt-32'>
                <Footer />
            </section>
        </main>
    )
}

function ProjectsNavigationButton({ 
    swiperInstance, 
    direction, 
    activeProject, 
    projects 
} : { 
    swiperInstance: React.RefObject<SwiperCore|null>, 
    direction: 'previous' | 'next', 
    activeProject: number, 
    projects: Project[] 
}) {
    const next = direction === 'next'
    const project = next ? projects[(activeProject + 1) % projects.length] : projects[(activeProject - 1 + projects.length) % projects.length]
    const enabled = Boolean(project)
    const projectIndex = projects.findIndex(p => p.name === project?.name)

    return (
        <button
            className="group grow-[2] relative px-8 py-4 cursor-pointer transition-all hover:grow-[3]"
            aria-label={next ? "Next Project" : "Previous Project"}
            onClick={() => {
                if(!enabled) return
                swiperInstance.current?.slideTo(projectIndex)
                window.scrollTo({ top: 0 })
            }}
        >
            {enabled ? (
                <div className="absolute inset-0 w-full h-full -z-1">
                    <img 
                        src={project?.image}
                        alt={project?.name}
                        className="object-cover object-right w-full h-full"
                        style={{ maskImage: `linear-gradient(to ${next ? 'left' : 'right'}, white 0%, transparent 100%)` }}
                    />
                    <div 
                        className={`absolute inset-0 bg-black/40 z-2 transition-colors group-hover:bg-${project.mainColor}/15`}
                        style={{ maskImage: `linear-gradient(to ${next ? 'left' : 'right'}, white 0%, transparent 100%)` }} 
                    />
                </div>
            ) : (
                <div className="absolute inset-0 w-full h-full -z-1 bg-gradient-to-br from-gray-600 to-gray-700" />
            )}

            <div className={`flex items-center justify-between gap-6 ${next ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`flex flex-col justify-between gap-2 w-fit transition-transform ${next ? 'group-hover:translate-x-full items-start group-hover:items-end' : 'group-hover:-translate-x-full items-end group-hover:items-start'}`}>
                    <h4 className="text-3xl font-semibold text-soft-white">
                        {project?.name}
                    </h4>
                    <span className="text-md font-normal text-gray-200">
                        {next ? "Next Project" : "Previous Project"}
                    </span>
                </div>
                <div className={`grid place-items-center size-10 rounded-full bg-soft-white/15 border-2 border-soft-white/20 scale-100 group-hover:scale-110 transition-transform ${next ? 'group-hover:translate-x-3' : 'group-hover:-translate-x-3'}`}>
                    <i className={`fa-solid ${next ? 'fa-chevron-right' : 'fa-chevron-left'} fa-lg`} />
                </div>
            </div>
        </button>
    )
}
