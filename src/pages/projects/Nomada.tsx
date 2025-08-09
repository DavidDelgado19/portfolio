import MockupCanvas from "../../canvas/MockupCanvas"
import { useEffect, useRef, useState } from "react"
import ChromaGrid from "../../ui/components/ChromaGrid"
import { useInView } from "motion/react"

function Slide({ contentRef }: { contentRef: React.RefObject<HTMLDivElement|null> }) {
    return (
        <section className="relative pt-24 grid place-items-center h-screen w-full">
            <div className="grid lg:grid-cols-[7fr_5fr] lg:grid-rows-1 grid-cols-1 grid-rows-[auto_auto] items-center gap-x-32 responsive-width-projects">
                <div className="flex flex-col items-start">
                    <h1 className="text-5xl font-bold mb-6" data-swiper-parallax="-500">
                        Nomada
                    </h1>
                    <p className="text-xl font-semibold mb-4" data-swiper-parallax="-300">
                        A smart travel planner that generates custom itineraries based on your preferences, time, and budget.
                    </p>
                    <p className="text-md font-normal mb-12" data-swiper-parallax="-200">
                        Nomada uses AI to suggest routes tailored to each traveler, considering trip duration, travel style, budget and even weather conditions — all in one intuitive web app.
                    </p>

                    <button 
                        className="text-md font-normal text-soft-white cursor-pointer px-6 py-2 rounded-full bg-gradient-to-br from-green-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20"
                        onClick={() => window.scrollTo({ top: contentRef.current?.offsetTop, behavior: "smooth" })}
                        data-swiper-parallax="-500"
                        data-swiper-parallax-duration="1400"
                    >
                        <div className="flex items-center gap-3">
                            Read more
                            <i className="fa-solid fa-arrow-down-long fa-xs" />
                        </div>
                    </button>
                </div>
                <div data-swiper-parallax="-500" data-swiper-parallax-duration="1800">
                    <Mockup />
                </div>
            </div>

            {/* BACKGROUND VIDEO */}
            <div className="absolute inset-0 bg-black opacity-90 -z-1">
                <video
                    className="absolute top-0 left-0 w-full h-full object-cover -z-2"
                    src="/assets/videos/nature_forest_background.mp4"
                    autoPlay loop muted
                />
            </div> 
        </section>
    )
}

function Content() {
    const techStackSectionRef = useRef<HTMLDivElement>(null)
    const isTechStackInView = useInView(techStackSectionRef, { once: true, margin: "-100px 0px -100px 0px" })

    return (
        <>
            <section className="relative w-full py-32">
                <div className="grid grid-cols-[5fr_4fr] grid-rows-1 items-start gap-18 mx-auto responsive-width">
                    <div className="flex flex-col">
                        <SectionTitle 
                            title="Travel Planning Reimagined"
                            subtitle="Project Overview"
                            icon="fa-plane -rotate-45"
                        />
                        <div className="text-soft-white text-md font-normal space-y-8 mt-2">
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/nomada/map-pin.png" alt="Map Pin" className="block size-8 object-contain" />
                                <p className="pt-2">Nomada was developed as a final-year academic project by a team of two. Beyond building the web app, the group conducted market research, designed a business model, outlined a financial plan, and proposed a marketing strategy to ensure real-world feasibility.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/nomada/map-pin.png" alt="Map Pin" className="block size-8 object-contain" />
                                <p className="pt-2">The platform creates dynamic travel itineraries based on the user's profile, budget, duration, and preferences, automatically suggesting destinations, transport, and activities that fit each traveler's style.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/nomada/map-pin.png" alt="Map Pin" className="block size-8 object-contain" />
                                <p className="pt-2">
                                    Nomada offers two trip generation modes: 
                                    <span className="text-gradient-green-purple font-semibold"> Instant Trip</span>, 
                                    which creates a one-day itinerary based on the user's current location, and 
                                    <span className="text-gradient-green-purple font-semibold"> Custom Plan</span>, 
                                    which allows full control over destinations, duration, and travel preferences.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="h-full flex items-end">
                        <img 
                            src="/assets/images/nomada/vector-app-preview.png" 
                            alt="Nomada App Preview" 
                            className="w-full object-contain" 
                        />
                    </div>
                </div>
            </section>

            <section 
                ref={techStackSectionRef} 
                className="relative w-full py-32"
            >
                <div className="mx-auto responsive-width">
                    <div className="flex flex-col mb-8">
                        <SectionTitle 
                            title="How was it implemented?"
                            subtitle="Features & Technologies"
                            icon="fa-code"
                        />
                    </div>
                    <div className="grid grid-cols-2 grid-rows-1 items-start gap-12 min-h-80">
                        {/* COMPASS */}
                        <div className="relative grid place-items-center size-14 bg-soft-white/20 rounded-full">
                            
                            {/* Contorno branco usando drop-shadow */}
                            <img
                                src="/assets/icons/wordpress.png"
                                alt="WordPress Contorno"
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-12 z-0"
                                style={{
                                    filter: "brightness(0) invert(1) drop-shadow(0 0 2px white)",
                                    opacity: 1,
                                }}
                            />
                            {/* Imagem principal */}
                            <img
                                src="/assets/icons/wordpress.png"
                                alt="WordPress"
                                className="relative size-10 z-10"
                            />
                        </div>

                        {/* CHROMA GRID */}
                        <ChromaGrid
                            isInView={isTechStackInView}
                            items={[
                                {
                                    title: "Frontend & Core Logic",
                                    text: "Built using WordPress as the CMS and enhanced with custom HTML, CSS, and JavaScript to handle both layout and interactivity. Includes responsive layouts, dynamic form flows, and user-driven logic for custom itineraries.",
                                    icon: "/assets/icons/web.png",
                                    borderColor: "#8B5CF6",
                                    cardGradient: "linear-gradient(145deg, #8B5CF6, #000)",
                                    imageGradient: "radial-gradient(circle at top left, #8B5CF6 0%, #312E81 100%)",
                                    techs: [
                                        { name: "WordPress", icon: "/assets/icons/wordpress.png" },
                                        { name: "HTML5", icon: "/assets/icons/html.png" },
                                        { name: "CSS3", icon: "/assets/icons/css.png" },
                                        { name: "JavaScript", icon: "/assets/icons/javascript.png" },
                                    ],
                                },
                                {
                                    title: "API Integration",
                                    text: "Integration with several external APIs such as Google Maps JavaScript API, Places Autocomplete API, Geocoding API, and OpenWeather API for dynamic location suggestions, detailed place info, and real-time weather forecasting.",
                                    icon: "/assets/icons/map.png",
                                    borderColor: "#10B981",
                                    cardGradient: "linear-gradient(210deg, #10B981, #000)",
                                    imageGradient: "radial-gradient(circle at top left, #10B981 0%, #064E3B 100%)",
                                    techs: [
                                        { name: "Google Cloud", icon: "/assets/icons/google-cloud.png" },
                                        { name: "Google Maps APIs", icon: "/assets/icons/google-places.png" },
                                        { name: "OpenWeather", icon: "/assets/icons/open-weather.png" },
                                    ],
                                },
                            ]}
                        />
                    </div>
                </div>
            </section>
        </>
    )
}

function SectionTitle({ title, subtitle, icon }: { title: string, subtitle: string, icon: string }) {

    return (
        <div className="flex flex-col items-start">
            <div className="relative flex items-center gap-4 mb-6">
                <div className={`grid place-items-center size-8 bg-gradient-to-br from-green-500/50 to-purple-600/50 rounded-full border-2 border-soft-white/20`}>
                    <i className={`${icon} fa-solid fa-sm text-soft-white`} />
                </div>
                <img 
                    src="/assets/images/nomada/dash-trail.png" 
                    alt="Heartbeat Pulse"
                    className="mask-fade-ltr absolute left-8 top-1/2 -translate-y-1/2 aspect-auto w-80 -z-3"
                />
                <h2 className="text-lg font-semibold text-soft-white">{subtitle}</h2>
            </div>
            <h3 className="text-4xl font-bold text-soft-white mb-8">{title}</h3>
        </div>
    )
}

function Mockup() {
    const [showModel, setShowModel] = useState(false);
  
    // Atrasar a montagem do modelo
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowModel(true);
        }, 100); // 100ms de delay
        
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="size-125">
            {showModel && (
                <MockupCanvas 
                    videoPath="/assets/videos/nature_forest_background.mp4" 
                    device="desktop" 
                />
            )}
        </div>
    )
}

/* EXPORTS */

const Nomada = () => null

Nomada.Slide = Slide
Nomada.Content = Content
Nomada.Mockup = Mockup

export default Nomada
