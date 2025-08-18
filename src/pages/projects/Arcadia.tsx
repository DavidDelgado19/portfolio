import { useEffect, useState } from "react";
import MockupCanvas from "../../canvas/MockupCanvas"

function Slide({ contentRef, isActive }: { contentRef: React.RefObject<HTMLDivElement|null>, isActive: boolean }) {

    return (
        <section className="relative pt-24 grid place-items-center h-screen w-full">
            <div className="grid lg:grid-cols-[7fr_5fr] lg:grid-rows-1 grid-cols-1 grid-rows-[auto_auto] items-center gap-x-32 responsive-width-projects">
                <div className="flex flex-col items-start">
                    <h1 className="text-5xl font-bold mb-6" data-swiper-parallax="-500">
                        Arcadia
                    </h1>
                    <p className="text-xl font-semibold mb-12" data-swiper-parallax="-300">
                        A Play Store–inspired online mobile game shop built with Flutter, focused on sleek UI/UX, smooth animations, and engaging frontend interactivity.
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
                    <Mockup isActive={isActive} />
                </div>
            </div>

            {/* BACKGROUND IMAGE */}
            {isActive && (
                <div className="absolute inset-0 w-full h-full -z-1">
                    <img 
                        src="/assets/images/arcadia/gaming-background.jpg" 
                        alt="Gaming Background" 
                        className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/30 z-10" />
                </div>
            )}
        </section>
    )
}

function Content() {
    return (
        <>
            <section className="relative w-full py-32">
                <div className="grid grid-cols-[7fr_5fr] grid-rows-1 items-start gap-12 mx-auto responsive-width">
                    <div className="flex flex-col">
                        <SectionTitle 
                            title="About the application"
                            subtitle="Project Overview"
                            icon="fa-gamepad"
                        />
                        <div className="text-soft-white text-md font-normal space-y-8 mt-2">
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/arcadia/target-marker.png" alt="Target Icon" className="block size-6 object-contain" />
                                <p>Arcadia was devoloped in a team of three and recreates the feel of an online game store, inspired by the design and navigation of the Google Play Store.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/arcadia/target-marker.png" alt="Target Icon" className="block size-6 object-contain" />
                                <p>It's a frontend-only application with a focus on clean aesthetics, visually organized layout, and smooth interactions.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/arcadia/target-marker.png" alt="Target Icon" className="block size-6 object-contain" />
                                <p>Arcadia delivers meaningful client-side interactivity: simple authentication, a game rating and comment system stored in-session, dynamic filters for games and reviews by name, rating, and other criteria, and even dark mode support.</p>
                            </div>
                            <div className="flex items-start gap-4">
                                <img src="/assets/images/arcadia/target-marker.png" alt="Target Icon" className="block size-6 object-contain" />
                                <p>This project serves as a showcase of my UI/UX skills in Flutter, state management, and visual components into a polished, functional experience.</p>
                            </div>
                        </div>
                    </div>
                    <div className="h-full flex items-end">
                        <img 
                            src="/assets/images/arcadia/gaming-illustration.png" 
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
                <div className="grid place-items-center size-8 bg-gradient-to-br from-blue-500/50 to-purple-600/50 rounded-full border-2 border-soft-white/20">
                    <i className={`${icon} fa-solid fa-sm text-soft-white`} />
                </div>
                <img 
                    src="/assets/images/arcadia/dash-trail.png" 
                    alt="Dash trail"
                    className="mask-fade-ltr absolute left-8 top-1/2 -translate-y-1/2 h-1 w-auto -z-3"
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
                    videoPath="/assets/videos/Arcadia_Demo.mp4" 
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
