import { Link, useLocation, useNavigate } from "react-router-dom";
import { Fragment, useEffect, useState } from "react";


export default function Navbar({ header = true, extraBgColor = true } : { header?: boolean, extraBgColor?: boolean }) {

    const [sticky, setSticky] = useState<boolean>(false)
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [location.pathname])

    const nav = (
        <nav className='relative responsive-width flex justify-between h-full m-auto py-4'>
            <div className='h-full aspect-square rounded-full bg-gradient-to-br from-gray-600/50 to-gray-800/50 shadow-md shadow-white/20 overflow-hidden'>
                <Link to='/' className='flex justify-center items-center h-full cursor-pointer'>
                    <img src='/assets/images/logo.jpg' alt='Logo' className='size-full object-contain' />
                </Link>
            </div>
            <ul className='absolute left-1/2 top-1/2 -translate-1/2 flex justify-center items-center px-6 py-2'>
                {[
                    {
                        name: 'Home',
                        path: '/',
                        icon: 'fa-house',
                    },
                    {
                        name: 'Myself',
                        path: '/myself',
                        icon: 'fa-user',
                    },
                    {
                        name: 'Projects',
                        path: '/projects',
                        icon: 'fa-briefcase',
                    },
                    {
                        name: 'Contact',
                        path: '/contact',
                        icon: 'fa-envelope',
                    }
                ].map(({ name, path, icon }, idx, arr) => (
                    <Fragment key={idx}>
                        <NavbarLink 
                            name={name}
                            path={path}
                            icon={icon}
                            isActive={location.pathname === path}
                        />
                        {idx < arr.length - 1 && (
                            <div className='rounded-full bg-soft-white size-1 mx-6' />
                        )}
                    </Fragment>
                ))}
            </ul>
            <button 
                className="text-md font-normal text-soft-white cursor-pointer px-6 py-1 rounded-full bg-gradient-to-br from-red-500/50 to-purple-600/50 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20 hover:animate-rubberband"
                onClick={() => navigate('/contact', { state: { focusForm: true }})}
            >
                <div className="flex items-center gap-3">
                    <i className="fa-solid fa-comment" />
                    Let's chat!
                </div>
            </button>
        </nav>
    )
    
    if(header) {
        return (
            <header className={`absolute inset-0 left-1/2 -translate-x-1/2 h-20 outline-2 z-10 transition-all duration-300 ${extraBgColor ? 'bg-[#17181c7c]' : ''} ${sticky ? 'fixed translate-y-3 w-[calc(100vw-3rem)] rounded-xl shadow-lg backdrop-blur-xl outline-white/10' : 'translate-y-0 w-full rounded-none shadow-2xl backdrop-blur-3xl outline-transparent'}`}>
                {nav}
            </header>
        )
    }
    
    return nav
}

function NavbarLink({ name, path, icon, isActive }: { name: string, path: string, icon: string, isActive: boolean }) {

    return (
        <li className={isActive ? 'flex items-center gap-2 rounded-full py-1 px-4 bg-white/10 backdrop-blur-md shadow-inner shadow-black/20 border-2 border-white/20' : ''}>
            {isActive && (
                <i className={`fa-solid fa-sm ${icon}`} />
            )}
            <Link to={path} className='block p-1 font-bold text-md cursor-pointer'>
                {name}
            </Link>
        </li>
    )
}