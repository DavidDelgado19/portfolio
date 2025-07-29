import { motion } from "motion/react"

type Props = {
    moveLeft: () => void,
    moveRight: () => void,
    isLeftKeyPressed: boolean,
    isRightKeyPressed: boolean,
    isLeftZoneActive: boolean,
    isRightZoneActive: boolean,
}

export default function NavigationButtons({ 
    moveLeft, 
    moveRight, 
    isLeftKeyPressed, 
    isRightKeyPressed, 
    isLeftZoneActive, 
    isRightZoneActive,
 }: Props) {
    return (
        <>
            <motion.button 
                className="absolute left-10 top-1/2 -translate-y-1/2 w-20 h-20 bg-blue-500 grid place-items-center rounded-full cursor-pointer"
                onClick={moveLeft}
                initial={{ opacity: 0.3 }}
                whileHover={{ scale: 1.2, opacity: 0.8, x: 0 }}
                animate={{ 
                    scale: isLeftKeyPressed ? 0.9 : 1,
                    x: isLeftZoneActive ? 0 : -100,
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                    scale: {
                        type: "spring",
                        stiffness: 200,
                        damping: 10,
                    },
                    opacity: { duration: 0.2 },
                    x: { ease: 'easeOut', duration: 0.2 }
                }}
            >
                <i className="fa-solid fa-chevron-left fa-2xl text-white"></i>
            </motion.button>

            <motion.button 
                className="absolute right-10 top-1/2 -translate-y-1/2 w-20 h-20 bg-blue-500 grid place-items-center rounded-full cursor-pointer"
                onClick={moveRight}
                initial={{ opacity: 0.3 }}
                whileHover={{ scale: 1.2, opacity: 0.8, x: 0 }}
                animate={{ 
                    scale: isRightKeyPressed ? 0.9 : 1 ,
                    x: isRightZoneActive ? 0 : 100,
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                    scale: {
                        type: "spring",
                        stiffness: 200,
                        damping: 10,
                    },
                    opacity: { duration: 0.2 },
                    x: { ease: 'easeOut', duration: 0.2 }
                }}
            >
                <i className="fa-solid fa-chevron-right fa-2xl text-white" />
            </motion.button>
        </>
    )
}