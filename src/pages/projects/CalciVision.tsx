import { motion, scale } from "motion/react"
import MockupCanvas from "../../canvas/MockupCanvas"
import { Timeline, TimelineStep } from "../../ui/components/Timeline"
import timelineData from "../../assets/data/timeline.json"
import { useEffect, useRef, useState } from "react"
import ChromaGrid from "../../ui/components/ChromaGrid"
import { useInView } from "motion/react"
import LetterStack from "../../ui/components/LetterStack"

function Slide({ contentRef, isActive } : { contentRef: React.RefObject<HTMLDivElement|null>, isActive: boolean }) {

    return (
        <section className="relative pt-24 grid place-items-center h-screen w-full">
            <div className="grid lg:grid-cols-[7fr_5fr] lg:grid-rows-1 grid-cols-1 grid-rows-[auto_auto] items-center gap-x-32 responsive-width-projects">
                <div className="flex flex-col items-start">
                    <h1 className="text-5xl font-bold mb-6" data-swiper-parallax="-500">
                        CalciVision
                    </h1>
                    <p className="text-xl font-semibold mb-4" data-swiper-parallax="-300">
                        A web platform that leverages machine learning models to detect and classify aortic valve calcification in echocardiography images.
                    </p>
                    <p className="text-md font-normal mb-12" data-swiper-parallax="-200">
                        It offers tools for manual and automatic annotation, calcium quantification, batch analysis, and clinical report generation, as well as patient management features.
                    </p>

                    <div className="flex gap-4">
                        <button 
                            className="text-md font-normal text-soft-white cursor-pointer px-6 py-2 rounded-full bg-gradient-to-br from-red-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20"
                            onClick={() => window.scrollTo({ top: contentRef.current?.offsetTop, behavior: "smooth" })}
                            data-swiper-parallax="-500"
                            data-swiper-parallax-duration="1400"
                        >
                            <div className="flex items-center gap-3">
                                Read more
                                <i className="fa-solid fa-arrow-down-long fa-xs" />
                            </div>
                        </button>
                        <button 
                            className="text-md font-normal text-soft-white cursor-pointer px-6 py-2 rounded-full border-2 border-soft-white/50"
                            onClick={() => window.open("https://www.youtube.com/watch?v=igzgNeoq2Og", "_blank")}
                            data-swiper-parallax="-500"
                            data-swiper-parallax-duration="1600"
                        >
                            <div className="flex items-center gap-3">
                                MVP Demo
                                <i className="fa-solid fa-up-right-from-square fa-xs" />
                            </div>
                        </button>
                    </div>
                </div>
                <div data-swiper-parallax="-500" data-swiper-parallax-duration="1800">
                    <Mockup isActive={isActive} />
                </div>
            </div>

            {/* BACKGROUND VIDEO */}
            {isActive && (
                <div className="absolute inset-0 opacity-90 -z-1">
                    <video
                        className="absolute top-0 left-0 w-full h-full object-cover -z-2"
                        src="/assets/videos/abstract_plexus_tech_background.mp4"
                        autoPlay loop muted
                    />
                </div>
            )}
        </section>
    )
}

function Content() {
    const timelineSectionRef = useRef<HTMLDivElement>(null)
    const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0)
    const [stepProgress, setStepProgress] = useState<number>(0)
    const numSteps = timelineData.length

    const techStackSectionRef = useRef<HTMLDivElement>(null)
    const isTechStackInView = useInView(techStackSectionRef, { once: true, margin: "-100px 0px -100px 0px" })

    useEffect(() => {
        const handleScroll = () => {
            if (!timelineSectionRef.current) return

            const container = timelineSectionRef.current
            const containerRect = container.getBoundingClientRect()
            const viewportHeight = window.innerHeight

            if (containerRect.top > 0) {
                setActiveTimelineStep(0)
                setStepProgress(0)
                return
            }

            const totalScrollable = container.offsetHeight - viewportHeight
            const scrollDistance = Math.abs(containerRect.top)

            if (scrollDistance >= totalScrollable) {
                setActiveTimelineStep(numSteps - 1)
                setStepProgress(1)
                return
            }

            const progress = scrollDistance / totalScrollable
            const stepIndex = Math.floor(progress * numSteps)
            const clampedStepIndex = Math.min(stepIndex, numSteps - 1)
            setActiveTimelineStep(clampedStepIndex)

            // Progresso local dentro do step
            const stepHeight = totalScrollable / numSteps
            const currentStepOffset = stepHeight * clampedStepIndex
            const localProgress = (scrollDistance - currentStepOffset) / stepHeight
            const clampedProgress = Math.max(0, Math.min(localProgress, 1))
            setStepProgress(clampedProgress)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)

    }, [numSteps])

    const scrollToStep = (step: number) => {
        if(!timelineSectionRef.current) return

        const containerTop = timelineSectionRef.current.offsetTop
        const containerHeight = timelineSectionRef.current.offsetHeight
        const viewportHeight = window.innerHeight

        const totalScrollable = containerHeight - viewportHeight
        const stepHeight = totalScrollable / numSteps

        const targetScrollY = containerTop + (stepHeight * step)

        window.scrollTo({
            top: targetScrollY,
            behavior: 'instant',
        })
    }

    return (
        <>
            <section className="relative w-full py-32">
                <div className="grid grid-cols-2 grid-rows-1 items-start gap-12 mx-auto responsive-width">
                    <div className="flex flex-col">
                        <SectionTitle 
                            title="Why CalciVision?"
                            subtitle="Project Overview"
                            icon="fa-hospital"
                        />
                        <p className="text-md font-normal text-soft-white mb-2">
                            Manual image interpretation is often slow, subjective, and prone to error — especially in high-demand hospital environments...
                        </p>
                        <p className="text-md font-normal text-soft-white mb-2">
                            This tool leverages <span className="text-gradient-red-purple">machine learning</span> to automatically detect and classify calcification areas, while still allowing 
                            full manual control and validation. It also streamlines clinical workflows with structured patient data, batch image analysis, and automated report generation.
                        </p>
                        <p className="text-md font-normal text-soft-white">
                            The project was developed over one academic year as the final capstone of a Computer Science degree, in a team of two, 
                            and validated by real healthcare professionals.
                        </p>
                    </div>
                    <div className="h-full flex items-end">
                        <img 
                            src="/assets/images/calcivision/ai-classification.png" 
                            alt="AI Classification Preview" 
                            className="w-full object-contain" 
                        />
                    </div>
                </div>
            </section>

            <section 
                ref={timelineSectionRef} 
                className={`relative w-full box-content pb-32`}
                style={{ height: `${numSteps * 100}vh` }}
            >
                <div className="sticky top-15 flex flex-col gap-6 w-full mx-auto responsive-width">
                    <SectionTitle 
                        title="The Power of Automated Analysis"
                        subtitle="Key Features"
                        icon="fa-gear"
                    />
                    <Timeline
                        steps={timelineData.length}
                        activeTimelineStep={activeTimelineStep}
                        setActiveTimelineStep={setActiveTimelineStep}
                        stepProgress={stepProgress}
                        scrollToStep={scrollToStep}
                    >
                        <TimelineStep 
                            windowText={`0${activeTimelineStep + 1}. ${timelineData[activeTimelineStep].title.substring(3)}`}
                            title={timelineData[activeTimelineStep].title}
                            description={timelineData[activeTimelineStep].description}
                            preview={timelineData[activeTimelineStep].preview}
                            topics={timelineData[activeTimelineStep].topics}  
                        />
                    </Timeline>
                </div>
            </section>

            <section 
                ref={techStackSectionRef}
                className="relative w-full py-32"
            >
                <div className="mx-auto responsive-width">
                    <div className="flex flex-col mb-8">
                        <SectionTitle 
                            title="How was it built?"
                            subtitle="Tech Stack"
                            icon="fa-code"
                        />
                    </div>
                    <div className="grid grid-cols-[2fr_5fr] grid-rows-1 items-start gap-8">
                        
                        <div className="relative grid place-items-center w-full h-full">
                            {/* Heart Image */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isTechStackInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.5 }}
                                className="group w-4/5 z-4"
                            >
                                <motion.img
                                    src="/assets/images/calcivision/low-poly-heart.png"
                                    alt="Low Poly Heart"
                                    className="w-full h-auto object-contain transition-transform duration-400 ease-in-out group-hover:scale-110 active:scale-120"
                                    onClick={() => (new Audio("/assets/sounds/heartbeat.mp3")).play()}
                                    animate={{ y: [-8, 8] }}
                                    transition={{
                                        repeat: Infinity,
                                        repeatType: "reverse",
                                        duration: 4,
                                        ease: "easeInOut"
                                    }}
                                />
                            </motion.div>
                            
                            {/* Rotating Red Rings */}
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%_-_25px)] w-[55%] h-auto z-1"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isTechStackInView ? { opacity: 0.25, scale: 1 } : {}}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.img 
                                    src="/assets/images/calcivision/red_ring.png"
                                    alt="Red Ring"
                                    className="w-full h-auto object-contain"
                                    animate={{ rotate: 360 }}
                                    transition={{ 
                                        repeat: Infinity, 
                                        repeatType: "loop",
                                        duration: 30, 
                                        ease: "linear" 
                                    }}
                                />
                            </motion.div>
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%_-_25px)] w-[100%] h-auto z-2"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isTechStackInView ? { opacity: 0.15, scale: 1 } : {}}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.img 
                                    src="/assets/images/calcivision/red_ring2.png"
                                    alt="Red Ring"
                                    className="w-full h-auto object-contain"
                                    animate={{ rotate: 360 }}
                                    transition={{ 
                                        repeat: Infinity, 
                                        repeatType: "loop",
                                        duration: 45, 
                                        ease: "linear" 
                                    }}
                                />
                            </motion.div>
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%_-_25px)] w-[90%] h-auto z-3"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isTechStackInView ? { opacity: 0.1, scale: 1 } : {}}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.img 
                                    src="/assets/images/calcivision/red_ring3.png"
                                    alt="Red Ring"
                                    className="w-full h-auto object-contain"
                                    animate={{ rotate: 360 }}
                                    transition={{ 
                                        repeat: Infinity, 
                                        repeatType: "loop",
                                        duration: 60, 
                                        ease: "linear" 
                                    }}
                                />
                            </motion.div>
                        </div>
                    
                        { /* CHROMA GRID */}
                        <ChromaGrid
                            isInView={isTechStackInView}
                            items={[
                                {
                                    title: "UI & Interaction",
                                    text: "Modern and responsive user interface built with React and Tailwind, designed in Figma and enhanced with Radix UI for accessibility and consistency.",
                                    icon: "/assets/icons/design.png",
                                    borderColor: "#3B82F6",
                                    cardGradient: "linear-gradient(145deg, #4F46E5, #000)",
                                    imageGradient: "radial-gradient(circle at top left, #3B82F6 0%, #1E3A8A 100%)",
                                    techs: [
                                        { name: "React", icon: "/assets/icons/react.svg" },
                                        { name: "Tailwind CSS", icon: "/assets/icons/tailwindcss.svg" },
                                        { name: "Javascript", icon: "/assets/icons/javascript.png" },
                                        { name: "Radix UI", icon: "/assets/icons/radixui.png" },
                                        { name: "Figma", icon: "/assets/icons/figma.svg" },
                                    ],
                                },
                                {
                                    title: "Backend, API & Data",
                                    text: "Secure REST API and backend logic powered by Django and DRF. Handles authentication, data validation, and structured storage of medical records.",
                                    icon: "/assets/icons/server.png",
                                    borderColor: "#10B981",
                                    cardGradient: "linear-gradient(210deg, #10B981, #000)",
                                    imageGradient: "radial-gradient(circle at top left, #10B981 0%, #064E3B 100%)",
                                    techs: [
                                        { name: "Django", icon: "/assets/icons/django.svg" },
                                        { name: "Python", icon: "/assets/icons/python.svg" },
                                        { name: "JWT", icon: "/assets/icons/jwt.png" },
                                        { name: "MySQL", icon: "/assets/icons/mysql.svg" },
                                    ],
                                },
                                {
                                    title: "AI & Processing",
                                    text: "Deep learning models and real-time image processing pipeline, with asynchronous task management and live feedback via WebSockets.",
                                    icon: "/assets/icons/machine-learning.png",
                                    borderColor: "#8B5CF6",
                                    cardGradient: "linear-gradient(145deg, #8B5CF6, #000)",
                                    imageGradient: "radial-gradient(circle at top left, #8B5CF6 0%, #312E81 100%)",
                                    techs: [
                                        { name: "Tensorflow", icon: "/assets/icons/tensorflow.png" },
                                        { name: "Celery", icon: "/assets/icons/celery.png" },
                                        { name: "Redis", icon: "/assets/icons/redis.png" },
                                        { name: "Websockets", icon: "/assets/icons/websocket.svg" },
                                    ],
                                },
                                {
                                    title: "DevOps & Deployment",
                                    text: "Containerized and version-controlled setup using Docker and GitHub.",
                                    icon: "/assets/icons/devops.png",
                                    borderColor: "#EF4444",
                                    cardGradient: "linear-gradient(195deg, #EF4444, #000)",
                                    imageGradient: "radial-gradient(circle at top left, #EF4444 0%, #7F1D1D 100%)",
                                    techs: [
                                        { name: "Docker", icon: "/assets/icons/docker.svg" },
                                        { name: "GitHub", icon: "/assets/icons/github.png" },
                                    ],
                                },
                            ]}
                        />
                    </div>
                </div>   
            </section>

            <section className="relative w-full py-32">
                <div className="mx-auto responsive-width">
                    <div className="flex flex-col mb-8">
                        <SectionTitle 
                            title="Voices Behind the Project"
                            subtitle="Testimonials"
                            icon="fa-comment"
                        />
                    </div>
                    <div className="grid place-items-center p-8">
                        <LetterStack 
                            cardDimensions={{ width: 600, height: 400 }}
                            items={[
                                {
                                    id: 1,
                                    avatar: "/assets/images/miguel_sales_dias_pfp.jpg",
                                    name: "Prof. Miguel Sales Dias",
                                    role: "University Professor",
                                    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
                                    stamp: {
                                        src: "/assets/images/calcivision/stamp2.png",
                                        bottom: 45,
                                        right: 15,
                                        size: 180,
                                    },
                                },
                                {
                                    id: 2,
                                    avatar: "/assets/images/rodrigo_janeiro_pfp.jpeg",
                                    name: "Rodrigo Janeiro",
                                    role: "Dev Colleague",
                                    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
                                    stamp: {
                                        src: "/assets/images/calcivision/stamp1.png",
                                        bottom: 20,
                                        left: 20,
                                        size: 180,
                                    },
                                    sticker: {
                                        src: "/assets/images/error_sticker.png",
                                        top: 100,
                                        right: 40,
                                        size: 50,
                                    }
                                },
                                {
                                    id: 3,
                                    avatar: "/assets/images/luis_bras_rosario_pfp.jpg",
                                    name: "Dr. Prof. Luís Brás Rosário",
                                    role: "Cardiologist",
                                    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
                                    stamp: {
                                        src: "/assets/images/calcivision/stamp3.png",
                                        bottom: 60,
                                        left: 15,
                                        size: 160,
                                    },
                                },
                            ]}
                        />
                    </div>
                </div>
            </section>

            <div className="absolute top-1375 left-40 -z-1 size-70 bg-red-500/50 rounded-full filter blur-3xl animate-long-pulse" />
        </>
    )
}

function SectionTitle({ title, subtitle, icon }: { title: string, subtitle: string, icon: string }) {

    return (
        <div className="flex flex-col items-start">
            <div className="relative flex items-center gap-4 mb-6">
                <div className="grid place-items-center size-8 bg-gradient-to-br from-red-500/50 to-purple-600/50 rounded-full border-2 border-soft-white/20">
                    <i className={`${icon} fa-solid fa-sm text-soft-white`} />
                </div>
                <img 
                    src="/assets/images/calcivision/heartbeat-pulse.svg" 
                    alt="Heartbeat Pulse"
                    className="mask-fade-ltr absolute left-4 top-1/2 -translate-y-1/2 aspect-auto w-60 -z-3"
                />
                <h2 className="text-lg font-semibold text-soft-white">{subtitle}</h2>
            </div>
            <h3 className="text-4xl font-bold text-soft-white mb-8">{title}</h3>
        </div>
    )
}

function Mockup({ isActive } : { isActive: boolean }) {
    const [showModel, setShowModel] = useState(false);
  
    // Atrasar a montagem do modelo
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowModel(isActive);
        }, 100); // 100ms de delay
        
        return () => clearTimeout(timer);
    }, [isActive]);

    return (
        <div className="size-125">
            {showModel && (
                <MockupCanvas 
                    videoPath="/assets/videos/CalciVision_Demo.mp4" 
                    device="desktop"
                />
            )}
        </div>
    )
}

/* EXPORTS */

const CalciVision = () => null

CalciVision.Slide = Slide
CalciVision.Content = Content
CalciVision.Mockup = Mockup

export default CalciVision
