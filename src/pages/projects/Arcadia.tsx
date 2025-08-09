import { useEffect, useState } from "react";
import MockupCanvas from "../../canvas/MockupCanvas"

function Slide({ contentRef }: { contentRef: React.RefObject<HTMLDivElement|null> }) {

    return (
        <section className="relative pt-24 grid place-items-center h-screen w-full">
            <div className="grid lg:grid-cols-[7fr_5fr] lg:grid-rows-1 grid-cols-1 grid-rows-[auto_auto] items-center gap-x-32 responsive-width-projects">
                <div className="flex flex-col items-start">
                    <h1 className="text-5xl font-bold mb-6" data-swiper-parallax="-500">
                        Arcadia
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
                            onClick={() => window.open("https://github.com/DavidDelgado19/Arcadia", "_blank")}
                            data-swiper-parallax="-500"
                            data-swiper-parallax-duration="1600"
                        >
                            <div className="flex items-center gap-3">
                                Source Code
                                <i className="fa-solid fa-up-right-from-square fa-xs" />
                            </div>
                        </button>
                    </div>
                </div>
                <div data-swiper-parallax="-500" data-swiper-parallax-duration="1800">
                    <Mockup />
                </div>
            </div>

            {/* BACKGROUND IMAGE */}
            <div className="absolute inset-0 w-full h-full -z-1">
                <img 
                    src="/assets/images/arcadia/gaming-background.jpg" 
                    alt="Gaming Background" 
                    className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/30 z-10" />
            </div>
        </section>
    )
}

function Content() {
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
                    className="mask-fade-ltr absolute left-6 top-1/2 -translate-y-1/2 aspect-auto w-60 -z-3"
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
                    videoPath="/assets/videos/CalciVision_Demo.mp4" 
                    device="mobile"
                />
            )}
        </div>
    )
}

/* EXPORTS */

const Arcadia = () => null

Arcadia.Slide = Slide
Arcadia.Content = Content
Arcadia.Mockup = Mockup

export default Arcadia
