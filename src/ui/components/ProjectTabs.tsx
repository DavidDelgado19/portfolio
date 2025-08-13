import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import projects from '../../assets/data/projects.json'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'


export default function ProjectTabs() {
    
    const swiperRef = useRef<HTMLDivElement>(null)
    const [swiperInstance, setSwiperInstance] = useState<any>(null)
    const [swiperProgress, setSwiperProgress] = useState<number>(0)
    const [autoplay, setAutoplay] = useState<boolean>(true)
    const [hasStarted, setHasStarted] = useState<boolean>(false)

    const navigate = useNavigate()

    useEffect(() => {
        if(!swiperRef.current || hasStarted) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersecting && swiperInstance) {
                    swiperInstance.autoplay.start()
                    setAutoplay(true)
                    setHasStarted(true)
                }
            },
            { threshold: 0.3 }
        )
        observer.observe(swiperRef.current)
        return () => observer.disconnect()
    }, [swiperInstance, hasStarted])

    return (
        <>
            <div className='flex items-center justify-between mb-6'>
                <h2 className="text-soft-white text-3xl font-bold">Project Highlights</h2>
                <div className='flex space-x-6'>
                    <div className='space-x-2'>
                        <button className="swiper-button-prev inline-flex items-center justify-center size-12 rounded-full border-2 border-white/20 shadow-md text-white hover:bg-gradient-to-br hover:from-blue-500/70 hover:to-purple-600/70 hover:scale-105 transition-all duration-200 focus:outline-none cursor-pointer" aria-label="Next project">
                            <i className="fa-solid fa-angle-left fa-xl" />
                        </button>
                        <button className="swiper-button-next inline-flex items-center justify-center size-12 rounded-full border-2 border-white/20 shadow-md text-white hover:bg-gradient-to-br hover:from-blue-500/70 hover:to-purple-600/70 hover:scale-105 transition-all duration-200 focus:outline-none cursor-pointer" aria-label="Next project">
                            <i className="fa-solid fa-angle-right fa-xl" />
                        </button>
                    </div>
                    <div 
                        className='group relative size-12 grid place-items-center cursor-pointer' 
                        onClick={() => {
                            if(!swiperInstance) return
                            if(autoplay) {
                                swiperInstance.autoplay.stop()
                                setAutoplay(false)
                                setSwiperProgress(1)
                            } else {
                                swiperInstance.autoplay.start()
                                setAutoplay(true)
                            }
                        }}
                        role='progressbar' 
                        aria-valuenow={swiperProgress} 
                        aria-valuemin={0} 
                        aria-valuemax={1}
                    >
                        <svg width={48} height={48} viewBox='0 0 40 40'>
                            <circle cx={20} cy={20} r={18} stroke="#8b5cf6" strokeWidth={4} fill="none" opacity={0.3} />
                            <circle cx={20} cy={20} r={18} stroke="#8b5cf6" strokeWidth={4} fill="none" strokeDasharray={2 * Math.PI * 18} strokeDashoffset={(1 - swiperProgress) * 2 * Math.PI * 18} />
                        </svg>
                        <div className='absolute top-1/2 left-1/2 -translate-1/2 opacity-100 group-hover:block group-hover:opacity-100 transition-opacity duration-300'>
                            <i className={`fa-solid ${autoplay ? 'fa-pause' : 'fa-play'} fa-lg`} />
                        </div>
                    </div>
                </div>
            </div>

            <div ref={swiperRef}>
                <Swiper 
                    onSwiper={setSwiperInstance}
                    pagination={{ clickable: true }} 
                    autoplay={hasStarted ? { delay: 6000, disableOnInteraction: true } : false}
                    onAutoplayStart={() => setAutoplay(true)}
                    onAutoplayResume={() => setAutoplay(true)}
                    onAutoplayStop={() => setAutoplay(false)}
                    onAutoplayTimeLeft={(_, __, progress) => setSwiperProgress(progress)}
                    navigation={{ nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }}
                    modules={[Pagination, Autoplay, Navigation]} 
                    speed={1000}
                    spaceBetween={40}
                >
                    {projects.map((project) => (
                        <SwiperSlide key={project.id} className='pb-8'>
                            <div className='grid grid-cols-2 gap-6 items-center'>
                                <div className="relative flex items-center h-90 group bg-soft-white/10 rounded-xl overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full object-cover object-left shadow-md transition-all duration-300 group-hover:object-right"
                                    />
                                    <div
                                        className="absolute top-0 bottom-0 w-full flex flex-col items-center justify-center gap-8 bg-gradient-to-br from-black/60 to-[#8b5cf6]/40 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-400"
                                        aria-hidden="true"
                                    >
                                        <i className="fa-solid fa-eye fa-2xl text-white drop-shadow" />
                                        <button tabIndex={0} className="px-4 py-2 rounded-full bg-white/20 text-white font-medium shadow hover:bg-white/30 cursor-pointer transition-colors">
                                            View screenshots
                                        </button>
                                    </div>
                                </div>
                                <div className='py-2'>
                                    <h3 className='text-2xl font-bold text-soft-white mb-2'>
                                        {project.title}
                                    </h3>
                                    <div className='space-y-2 mb-4'>
                                        {project.description.map((desc, idx) => (
                                            <p key={idx} className='text-soft-white text-md'>
                                                {desc}
                                            </p>
                                        ))}
                                    </div>
                                    <div className='flex flex-wrap gap-2 mb-8'>
                                        {project.technologies.map((tech, idx) => (
                                            <div key={idx} className='flex items-center gap-2 px-3 py-2 bg-white/10 text-xs text-white rounded-full'>
                                                <img src={tech.icon} alt={tech.name} className='size-4' />
                                                <span>{tech.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {project.url && (
                                        <button 
                                            onClick={() => navigate(project.url)}
                                            className='px-6 py-2 rounded-full bg-gradient-to-br from-blue-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20 text-sm font-normal text-soft-white cursor-pointer'
                                        >
                                            View Project →
                                        </button>
                                    )}
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </>
    )
}