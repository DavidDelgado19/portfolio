import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function ScrollTopButton() {
    
    const [active, setActive] = useState<boolean>(false)

    useEffect(() => {
        const handleScroll = () => {
            setActive(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <motion.button
            initial={{ y: 80, opacity: 0.25 }}
            animate={active ? { y: 0, opacity: 1 } : {}}
            transition={{ type: 'spring', duration: 0.8 }}
            className="fixed bottom-6 right-6 z-10"
            onClick={handleClick}
            aria-label="Scroll to top"
        >
            <div className="size-12 grid place-items-center rounded-full bg-gradient-to-br from-blue-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20 cursor-pointer transition-transform duration-500 hover:scale-110">
                <i className="fa-solid fa-arrow-up-long fa-lg translate-y-px text-soft-white" />
            </div>
        </motion.button>
    )
}