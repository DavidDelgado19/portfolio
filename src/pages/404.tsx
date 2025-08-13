import Navbar from "../ui/components/Navbar";
import GlitchText from "../ui/components/GlitchText";
import { Link } from "react-router-dom";

export default function NotFound404() {
    return (
        <main className="relative h-screen">
            {/* HEADER with NAVBAR */}
            <Navbar />

            <div className="flex flex-col justify-center items-center h-full responsive-width m-auto">
                <span className="relative font-mono uppercase font-semibold text-soft-white text-lg translate-y-12 z-1">code</span>
                <GlitchText
                    speed={1}
                    enableShadows={true}
                    enableOnHover={false}
                    className="font-mono"
                >
                    404
                </GlitchText>

                <span className="text-soft-white text-2xl mb-8">Oops, looks like you went a little too far…</span>
                
                <div className="group size-12 px-4 rounded-full border-2 border-white/20 overflow-hidden transition-all duration-500 hover:w-45 hover:bg-gradient-to-br hover:from-blue-500/50 hover:to-purple-600/50 hover:shadow-inner hover:shadow-black/20">
                    <Link 
                        to='/'
                        aria-label="Back to home"
                        className="flex justify-start items-center gap-4 size-full cursor-pointer"
                    >
                        <i className="fa-solid fa-arrow-left" />
                        <span className="opacity-0 text-nowrap transition-opacity duration-500 group-hover:opacity-100">Take me home</span>
                    </Link>
                </div>
            </div>
        </main>
    )
}
