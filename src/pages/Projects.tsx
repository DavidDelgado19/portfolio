import { CSSProperties, useEffect, useRef, useState } from "react";
import Footer from "../ui/components/Footer";
import Navbar from "../ui/components/Navbar";
import CalciVision from "./projects/CalciVision";
import Nomada from "./projects/Nomada";
import Arcadia from "./projects/Arcadia";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { useSearchParams } from "react-router-dom";
import { Parallax } from "swiper/modules";
import ScrollTopButton from "../ui/components/ScrollTopButton";

interface ProjectComponentModule {
    (): null;
    Slide: (props: {
        contentRef: React.RefObject<HTMLDivElement | null>;
        isActive: boolean;
        mainColor?: string;
    }) => React.ReactNode;
    Content: (props: {
        mainColor?: string;
        textGradientClass?: string;
    }) => React.ReactNode;
    Mockup: (props: {
        isActive: boolean;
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
                    parallax={true}
                    modules={[ Parallax ]}
                >
                    {projects.map((ProjectObj, idx) => (
                        <SwiperSlide key={idx}>
                            {/* PROJECT SLIDE */}
                            <ProjectObj.component.Slide 
                                contentRef={contentRef} 
                                mainColor={ProjectObj.mainColor}
                                isActive={activeProject === idx}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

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
                <div className="relative w-full h-full bg-black">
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
                        style={{ maskImage: "linear-gradient(to right, transparent 0%, white 50%, transparent 100%)" }}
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

            <ScrollTopButton />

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
    const next = direction === 'next';
    const isFirst = activeProject === 0;
    const isLast = activeProject === projects.length - 1;

    let project: Project | undefined;
    let projectIndex: number;
    let enabled: boolean;

    if (next) {
        enabled = !isLast;
        project = enabled ? projects[activeProject + 1] : undefined;
        projectIndex = enabled ? activeProject + 1 : activeProject;
    } else {
        enabled = !isFirst;
        project = enabled ? projects[activeProject - 1] : undefined;
        projectIndex = enabled ? activeProject - 1 : activeProject;
    }

    interface CustomCSSProperies extends CSSProperties {
        "--hover-color": string
    }

    return (
        <button
            className="group relative max-w-90 w-full px-8 py-4 bg-black cursor-pointer"
            style={{ cursor: enabled ? 'pointer' : 'auto' }}
            aria-label={next ? "Next Project" : "Previous Project"}
            onClick={() => {
                if(!enabled) return
                swiperInstance.current?.slideTo(projectIndex, 0)
                window.scrollTo({ top: 0 })
            }}
            onMouseEnter={(e) => {
                if(!enabled) return
                const overlay = e.currentTarget.querySelector('.overlay') as HTMLElement;
                overlay.style.backgroundColor = `var(--hover-color)`;
                overlay.style.opacity = "0.2";
            }}
            onMouseLeave={(e) => {
                if(!enabled) return
                const overlay = e.currentTarget.querySelector('.overlay') as HTMLElement;
                overlay.style.backgroundColor = "rgba(0,0,0,0.4)";
                overlay.style.opacity = "1";
            }}
        >
            {enabled ? (
                <div className="absolute inset-0 w-full h-full z-1">
                    <img 
                        src={project?.image}
                        alt={project?.name}
                        className="object-cover object-right w-full h-full"
                        style={{ maskImage: `linear-gradient(to ${next ? 'left' : 'right'}, white 0%, transparent 100%)` }}
                    />
                    <div 
                        className="overlay absolute inset-0 bg-black/20 z-2 transition-all group-hover:bg-opacity-20"
                        style={{ 
                            maskImage: `linear-gradient(to ${next ? 'left' : 'right'}, white 0%, transparent 100%)`,
                            "--hover-color": `var(--color-${project?.mainColor})`,
                            backgroundColor: "rgba(0,0,0,0.2)"
                        } as CustomCSSProperies}
                    />
                </div>
            ) : (
                <div className="absolute inset-0 w-full h-full z-1">
                    <div className="absolute inset-0 w-full h-full z-2 bg-black/50" />
                    <img 
                        src="/assets/images/9781485.jpg" 
                        alt="Abstract shapes" 
                        className="relative w-full h-full object-cover grayscale-100 z-1" 
                        style={{ maskImage: `linear-gradient(to ${next ? 'left' : 'right'}, white 0%, transparent 100%)` }}
                    />
                    <div 
                        className="overlay absolute inset-0 bg-black/60 z-3 transition-all"
                        style={{ 
                            maskImage: `linear-gradient(to ${next ? 'left' : 'right'}, white 0%, transparent 100%)`,
                            backgroundColor: "rgba(0,0,0,0.6)"
                        }} 
                    />
                </div>
            )}

            {enabled && (
                <div className={`relative z-3 flex items-center justify-between gap-6 ${next ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`interpolate-intrinsic-size flex flex-col justify-between gap-2 w-fit transition-all group-hover:w-full ${next ? 'items-end pr-2' : 'items-start pl-2'}`}>
                        <h4 className="text-3xl font-semibold text-soft-white">
                            {project?.name}
                        </h4>
                        <div className={`flex text-md text-gray-200 w-full ${next ? 'justify-start' : 'justify-end'}`}>
                            <div className={`interpolate-intrinsic-size w-fit group-hover:w-full transition-all ${next ? 'text-right' : 'text-left'}`}>
                                {next ? "Next Project" : "Previous Project"}
                            </div>
                        </div>
                    </div>
                    <div className={`grid place-items-center size-10 aspect-square rounded-full bg-soft-white/15 border-2 border-soft-white/20 scale-100 group-hover:scale-110 transition-transform`}>
                        <i className={`fa-solid ${next ? 'fa-chevron-right' : 'fa-chevron-left'} fa-lg`} />
                    </div>
                </div>
            )}
        </button>
    )
}
