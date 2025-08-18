import { motion, useInView } from "motion/react"
import RoomScene from "../canvas/RoomScene"
import StackCanvas from "../canvas/StackCanvas"
import { useRef, useState } from "react"
import FlashlightCanvas from "../canvas/FlashlightCanvas"
import ProjectTabs from "../ui/components/ProjectTabs"
import Navbar from "../ui/components/Navbar"
import Footer from "../ui/components/Footer"
import GradientText from "../ui/components/GradientText"
import MagicBento from "../ui/components/MagicBento"
import ScrollTopButton from "../ui/components/ScrollTopButton"
import { Link } from "react-router-dom"

export default function Myself() {

    const stackCanvasRef = useRef<HTMLDivElement>(null)
    const flashlightCanvasRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const subtitleRef = useRef<HTMLHeadingElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const paragraphRef = useRef<HTMLParagraphElement>(null)
    const cardWrapperRef = useRef<HTMLDivElement>(null)
    const quoteRef = useRef<HTMLQuoteElement>(null)
    const bentoCardRef = useRef<HTMLDivElement>(null)

    const isStackCanvasInView = useInView(stackCanvasRef, { once: false }) // Optimization
    const isFlashlightCanvasInView = useInView(flashlightCanvasRef, { once: false }) // Optimization
    const isTitleInView = useInView(titleRef, { once: true })
    const isSubtitleInView = useInView(subtitleRef, { once: true })
    const isTextInView = useInView(textRef, { once: true })
    const isParagraphInView = useInView(paragraphRef, { once: true })
    const isCardWrapperInView = useInView(cardWrapperRef, { once: true })
    const isQuoteInView = useInView(quoteRef, { once: true })

    return (
        <main className='relative'>
            {/* HEADER with NAVBAR */}
            <Navbar />

            {/* HERO SECTION */}
            <section className='relative pt-24 flex justify-center h-screen w-full'>
                <div className='grid lg:grid-cols-[7fr_6fr] lg:grid-rows-1 grid-cols-1 grid-rows-[auto_auto] items-center gap-x-32 responsive-width'>
                    <div className='flex flex-col items-start'>
                        <motion.div 
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.8 }}
                            className='flex items-center space-x-2 mb-4'
                        >
                            <h4 className='text-xl font-semibold'>
                                Hi there, I'm David
                            </h4>
                            <div className='inline-block origin-[70%_80%] text-2xl animate-wave'>👋</div>
                        </motion.div>

                        <motion.h1 
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }}
                            className="text-6xl font-semibold mb-8 relative"
                        >
                            <GradientText
                                colors={["#2b7fff", "#c27aff", "#ad46ff"]}
                                animationSpeed={3}
                                showBorder={false}
                            >
                                FullStack Developer
                            </GradientText>
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 1.2 }}
                            className='text-lg font-normal mb-6'
                        >
                            Graduated in Software Development and Applications from ISCTE Sintra (Lisbon, Portugal), I'm a full-stack developer passionate about building websites, applications, or anything in between. I enjoy crafting clean, sleek, and user-focused digital experiences.
                        </motion.p>

                        <motion.div 
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 1.4 }}
                            className="px-6 py-2 rounded-[100px] bg-gradient-to-br from-blue-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20"
                        >
                            <button 
                                onClick={() => titleRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                className='flex items-center gap-2 text-md font-normal text-soft-white cursor-pointer'
                            >
                                Take a look
                                <i className="fa-solid fa-arrow-down fa-sm" />
                            </button>
                        </motion.div>
                    </div>

                    {/* 3D ROOM CANVAS */}
                    <div className='relative w-full h-125'>
                        <RoomScene />
                    </div>
                </div>
            </section>

            {/* AURORA EFFECTS */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
                <div className="absolute top-75 right-50 size-80 bg-[#8b5cf6]/40 rounded-full filter blur-3xl animate-long-pulse" />
                <div className="absolute top-46 left-8 size-64 bg-[#3b82f6]/20 rounded-full filter blur-2xl animate-long-pulse" />
            </div>
            <div className="absolute inset-0 -z-10 overflow-hidden aurora-fadeout">
                <div className="absolute top-200 left-1/2 w-[150%] h-[200px] -translate-x-1/2 rotate-10 blur-2xl rounded-[20%] rounded-b-[100%] bg-linear-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 animate-long-pulse" />
                <div className="absolute -top-120 left-1/2 w-[150%] h-[400px] -translate-x-1/2 rotate-24 blur-2xl rounded-[50%] bg-linear-to-r from-[#3b82f6]/40 to-[#8b5cf6]/40 animate-long-pulse" />
            </div>

            {/* MY STACK/SKILLS SECTION */}
            <section className='relative w-full py-32'>
                <div className='flex flex-col items-center mx-auto responsive-width'>
                    <motion.h2 
                        ref={titleRef}
                        initial={{ opacity: 0, y: 100 }}
                        animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className='text-6xl font-bold text-center mb-16'
                    >
                        My Skills
                    </motion.h2>

                    <motion.h4 
                        ref={subtitleRef}
                        initial={{ opacity: 0, y: 80 }}
                        animate={isSubtitleInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className='text-2xl font-semibold text-center mb-12'
                    >
                        Frameworks, libraries & languages I'm used to
                    </motion.h4>
                    
                    <motion.div 
                        ref={textRef}
                        initial={{ opacity: 0, y: 60 }}
                        animate={isTextInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className='text-xl font-normal text-center leading-8'
                    >
                        <span>Whether it’s a smooth UI or a solid API - I build </span>
                        <span className='space-x-2 mx-2'>
                            <motion.div 
                                initial={{ opacity: 0, x: 50 }}
                                animate={isTextInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.4, ease: [.54, .25, .75, .58], delay: 0.8 }}
                                className='relative inline-block py-px pl-3 pr-2 font-mono font-bold uppercase text-xl text-soft-white bg-[#8b5cf6]'
                            >
                                <div className='absolute top-1/2 transform -translate-y-1/2 -right-1 w-2 h-4 bg-[#8b5cf6]' />
                                block
                            </motion.div> 
                            <motion.div 
                                initial={{ opacity: 0, x: 50 }}
                                animate={isTextInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.4, ease: [.54, .25, .75, .58], delay: 1.2 }}
                                className='puzzle-block relative inline-block py-px pl-3 pr-2 font-mono font-bold uppercase text-xl text-[#8b5cf6] bg-soft-white'
                            >
                                <div className='absolute top-1/2 transform -translate-y-1/2 -right-1 w-2 h-4 bg-soft-white' />
                                by
                            </motion.div>
                            <motion.div 
                                initial={{ opacity: 0, x: 50 }}
                                animate={isTextInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.4, ease: [.54, .25, .75, .58], delay: 1.6 }}
                                className='puzzle-block relative inline-block py-px pl-3 pr-2 font-mono font-bold uppercase text-xl text-soft-white bg-[#8b5cf6]'
                            >
                                block
                            </motion.div>
                        </span>
                        <span>, turning complex ideas into usable, scalable solutions.</span>
                    </motion.div>
                    
                    {/* STACK CANVAS */}
                    <div ref={stackCanvasRef} className='relative w-full h-140 my-8'>
                        {isStackCanvasInView && <StackCanvas />}
                    </div>
                    
                    <div ref={cardWrapperRef} className="grid grid-cols-3 gap-4 w-full mb-18 min-w-50 items-stretch">
                        {[
                            {
                                title: "Backend & DevOps",
                                description: [
                                    "I build robust and secure APIs, ensuring scalability and performance.",
                                    "I'm experienced with asynchronous pipelines using Celery and Redis, containerized deployments with Docker, and CI/CD automation via GitHub Actions."
                                ],
                                icon: "fa-gears",
                            }, {
                                title: "Frontend & UI/UX",
                                description: [
                                    "I craft responsive and neat interfaces starting from the solid trio HTML, CSS and JavaScript.",
                                    "With Figma for design and React, TailwindCSS, and Three.js for development, I aim for intuitive interaction, aesthetic consistency and smooth flow using animations."
                                ],
                                icon: "fa-palette",
                            }, {
                                title: "CS Fundamentals",
                                description: [
                                    "I have a solid foundation in algorithms, data structures, and object-oriented programming, and I enjoy tackling challenging CS problems.",
                                    "I'm also familiar with core concepts in networking, operating systems, and virtualization."
                                ],
                                icon: "fa-puzzle-piece",
                            }
                        ].map((skill, idx) => (
                            <SkillCard 
                                key={idx}
                                title={skill.title}
                                description={skill.description}
                                icon={skill.icon}
                                showAnimation={isCardWrapperInView}
                                delay={idx * 0.25}
                            />
                        ))}
                    </div>

                    <motion.p 
                        ref={paragraphRef}
                        initial={{ opacity: 0, y: 60 }}
                        animate={isParagraphInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className='text-xl font-normal text-pale-white'
                    >
                        I love exploring new tools - In fact, this portfolio was my first Three.js and Framer Motion project.
                    </motion.p>
                </div>
            </section>

            {/* AURORA EFFECTS - STACK/SKILLS SECTION */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
                <div className="absolute top-580 left-20 size-92 bg-[#3b82f6]/30 rounded-full filter blur-3xl animate-long-pulse" />
                <div className="absolute top-310 left-1/2 -translate-x-1/2 size-140 bg-[#8b5cf6]/10 rounded-full filter blur-2xl animate-long-pulse" />
                <div className="absolute top-460 left-1/2 w-[85vw] h-40 -translate-x-1/2 -rotate-6 blur-2xl rounded-[50%] bg-gradient-to-r from-[#3b82f6]/30 via-[#8b5cf6]/20 to-[#3b82f6]/30 animate-long-pulse" />
            </div>
            <div className="absolute inset-0 -z-10 overflow-hidden aurora-fadeout pointer-events-none">
                <div className="absolute top-280 -left-10 w-[150px] h-[500px] bg-gradient-to-b from-[#8b5cf6]/30 via-[#3b82f6]/20 to-[#8b5cf6]/20 blur-2xl rounded-br-[80%] rounded-tr-[80%] -rotate-[2deg] pointer-events-none animate-long-pulse -z-10" />
            </div>

            {/* BENTO GRID SECTION */}
            <section className='relative w-full py-32'>
                <div className="mx-auto responsive-width">
                    <motion.h2 
                        initial={{ opacity: 0, y: 100 }}
                        animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className='text-6xl font-bold mb-16'
                    >
                        My Profile
                    </motion.h2>
                </div>

                <MagicBento>
                    <div className='bento-grid-card bento-grid-bio w-full h-full bg-[#2b2d357c] shadow-xs shadow-[#3b82f6]/20 backdrop-blur-md p-8 rounded-lg transition-all hover:shadow-lg hover:-translate-y-1'>
                        <div className='grid grid-cols-2 gap-6 h-full'>
                            <img src='/assets/images/grid1.png' alt='Profile Picture' className='w-full h-full object-contain' />
                            <div className='flex flex-col'>
                                <h3 className='text-soft-white text-3xl font-bold mb-6'>Meet the dev</h3>
                                <p className='text-pale-white text-md font-normal mb-2'>I’m a curious software developer with a soft spot for clean interfaces and purposeful applications.</p>
                                <p className='text-pale-white text-md font-normal'>Outside of coding, I’m into discovering new music, cooking, diving into sci-fi movies and anime, and workout.</p>
                            </div>
                        </div>
                    </div>

                    <div className='bento-grid-card bento-grid-timezone w-full h-full bg-[#2b2d357c] shadow-xs shadow-[#3b82f6]/20 backdrop-blur-md p-8 rounded-lg transition-all hover:shadow-lg hover:-translate-y-1'>
                        <div className='grid grid-rows-[auto_1fr] gap-6 h-full'>
                            <div className='grid place-items-center w-full'>
                                <img src='/assets/images/map_pin.png' alt='Map Pin' className='size-24 object-contain' />
                            </div>
                            <div className='flex flex-col space-y-2'>
                                <h3 className='text-soft-white text-xl font-bold'>Where && When</h3>
                                <p className='text-pale-white text-md font-normal'>I'm based in Portugal (GMT+1), but good ideas don’t follow a schedule.</p>
                                <Link to='/contact' className='flex justify-center items-center gap-3 w-full mt-auto p-[6px] text-md rounded-4xl bg-gradient-to-br from-blue-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20 cursor-pointer'>
                                    <span className='relative size-2 bg-green-500 rounded-full'>
                                        <div className='absolute top-1/2 left-1/2 -translate-1/2 size-3 bg-green-500 rounded-full animate-custom-ping' />
                                    </span>
                                    Reach me
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className='bento-grid-card bento-grid-future w-full h-full bg-[#2b2d357c] shadow-xs shadow-[#3b82f6]/20 backdrop-blur-md p-8 rounded-lg transition-all hover:shadow-lg hover:-translate-y-1'>
                        <div className='grid grid-rows-[auto_1fr] gap-6 h-full'>
                            <div className='grid place-items-center w-full'>
                                <img src='/assets/images/rocket.png' alt='Rocket' className='size-24 object-contain' />
                            </div>
                            <div className='flex flex-col space-y-4'>
                                <h3 className='text-soft-white text-xl font-bold'>What comes next?</h3>
                                <p className='text-pale-white text-md font-normal'>Exploring the cloud next — AWS is my next stop. Eager to learn and explore new tools, both client and server side.</p>
                            </div>
                        </div>
                    </div>

                    <div 
                      ref={bentoCardRef} 
                      className='bento-grid-card bento-grid-canvas bg-[#2b2d357c] shadow-xs shadow-[#3b82f6]/20 rounded-lg w-full h-full overflow-visible relative' 
                      style={{ overflow: 'visible' }}
                    >
                      <div 
                        className="absolute z-9 pointer-events-none"
                        style={{
                          top: '-100px',
                          left: '-100px',
                          width: 'calc(100% + 200px)', 
                          height: 'calc(100% + 200px)'
                        }}
                      >
                        <div 
                          ref={flashlightCanvasRef} 
                          className='relative w-full h-full pointer-events-auto'
                        >
                          {isFlashlightCanvasInView && <FlashlightCanvas cardRef={bentoCardRef} />}
                        </div>
                      </div>
                    </div>

                    <div className='bento-grid-card bento-grid-projects bento-grid-card w-full h-full bg-[#2b2d357c] shadow-xs shadow-[#3b82f6]/20 backdrop-blur-md p-8 rounded-lg transition-all hover:shadow-lg hover:-translate-y-1'>
                        <ProjectTabs />
                        <img src="/assets/images/spotlight1.png" alt="Spotlight" className='absolute right-0 top-0 h-full -z-1' />
                    </div>
                </MagicBento>
            </section>

            <section className='relative w-full pt-12'>
                <div className="flex justify-center mx-auto responsive-width">
                    <motion.blockquote
                        ref={quoteRef}
                        initial={{ opacity: 0, y: 100 }}
                        animate={isQuoteInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <i className="fa-solid fa-quote-left fa-2xl scale-200 mb-8 ml-4" />
                        <p className="text-xl text-soft-white font-light italic leading-relaxed">
                            " I write code. And sometimes it even does what I meant! "
                        </p>
                        <motion.div 
                            initial={{ opacity: 0, x: -40 }}
                            animate={isQuoteInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.4, ease: 'easeOut', delay: 1.2 }}
                            className="mt-4 text-right text-md text-pale-white font-medium"
                        >
                            — Me
                        </motion.div>
                    </motion.blockquote>
                </div>
            </section>

            <ScrollTopButton />

            {/* FOOTER SECTION */}
            <section className='relative w-full mt-32 pt-32'>
                <Footer />
            </section>
        </main>
    )
}

function SkillCard({ title, description, icon, showAnimation, delay }: { title: string, description: string|string[], icon: string, showAnimation: boolean, delay: number }) {
    
    const [isHovering, setIsHovering] = useState(false)

    return (
        <motion.div 
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            animate={showAnimation ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay }}
        >
            <motion.div
                className='h-full p-6 bg-white/5 backdrop-blur-md rounded-xl border-2 border-white/10 shadow-lg shadow-black/20 hover:bg-[#8b5cf6]/10 hover:border-[#8b5cf6]/10 hover:shadow-2xl hover:shadow-black/60 transition-colors duration-300'
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={isHovering ? { opacity: 1, y: -10, scale: 1.02 } : {}}
                transition={{ duration: 0.3, ease: 'easeOut', delay: 0 }}
            >
                <div className="flex items-center space-x-6 mb-4">
                    <div className={`grid place-items-center size-10 bg-gradient-to-br ${isHovering ? 'from-blue-500/50 to-purple-600/50 scale-120' : 'from-white/10 to-white/10'} border border-white/20 rounded-full shadow-inner shadow-black/30 transition-all duration-300`}>
                        <i className={`fa-solid ${icon} text-white/90`} />
                    </div>
                    <h3 className="grow text-2xl font-semibold">
                        <SplitText text={title} isHovering={isHovering} />
                    </h3>
                </div>
                {description instanceof Array ? (
                    description.map((paragraph, idx) =>
                        <p key={idx} className={`text-md text-soft-white font-light ${idx < description.length - 1 ? 'mb-2' : ''}`}>{paragraph}</p>
                    )
                ) : (
                    <p className="text-md text-soft-white font-light">{description}</p>
                )}
            </motion.div>
        </motion.div>
    )
}

function SplitText({ text, isHovering }: { text: string, isHovering: boolean }) {
    const chars = text.split('')

    return (
        <span className='inline-block'>
            {chars.map((char, idx) => (
                <motion.span
                    key={idx}
                    className='inline-block'
                    initial={{ y: 0 }}
                    animate={isHovering ? { y: [0, -8, 0], rotateZ: [0, -5, 0] } : { y: 0, rotateZ: [0, 0, 0] }}
                    transition={{
                        delay: idx * 0.03,
                        times: [0, 0.4, 1],
                        duration: 0.5,
                        ease: ['easeIn', 'easeOut'],
                    }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </span>
    )
}
