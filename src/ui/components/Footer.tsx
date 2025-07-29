import { Link } from "react-router-dom";


export default function Footer() {

    return (
        <footer className='absolute bottom-0 left-0 right-0 responsive-width mx-auto py-8 z-6'>
            <div className='absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-soft-white/0 via-soft-white/40 to-soft-white/0' />
            <div className='flex justify-between items-center text-soft-white/80 px-12'>
                <div className="flex items-center gap-4 text-sm" aria-label="Policies">
                    <Link to='/'>Terms & Conditions</Link>
                    <div className='rounded-full bg-soft-white size-1' />
                    <Link to='/'>Privacy Policy</Link>
                </div>
                <div aria-label='Social Media Links' className='flex items-center gap-2 text-sm'>
                    <a href="https://github.com/DavidDelgado19" target="_blank" aria-label="GitGub" title="GitHub" className='grid place-items-center size-10 rounded-full bg-gradient-to-br from-gray-600/50 to-gray-800/50'>
                        <i className="fa-brands fa-github fa-xl text-soft-white/40" />
                    </a>
                    <a href="https://linkedin.com/in/david-delgado-51b113365" target="_blank" aria-label="LinkedIn" title="LinkedIn" className='grid place-items-center size-10 rounded-full bg-gradient-to-br from-gray-600/50 to-gray-800/50'>
                        <i className="fa-brands fa-linkedin fa-xl text-soft-white/40" />
                    </a>
                    <a href="https://x.com/davidcrdelgado" target="_blank" aria-label="Twitter/X" title="Twitter/X" className='grid place-items-center size-10 rounded-full bg-gradient-to-br from-gray-600/50 to-gray-800/50'>
                        <i className="fa-brands fa-x-twitter fa-xl text-soft-white/40" />
                    </a>
                </div>
                <div className='text-sm text-soft-white/60'>
                    © {new Date().getFullYear()} David Delgado All rights reserved.
                </div>
            </div>
        </footer>
    )
}