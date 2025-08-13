import { useEffect, useRef, useState } from "react";
import ContactCanvas from "../canvas/ContactCanvas";
import Footer from "../ui/components/Footer";
import Navbar from "../ui/components/Navbar";
import Lanyard from "../ui/components/Lanyard";
import  emailjs from "@emailjs/browser";
import { useLocation } from "react-router-dom";

export default function Contact() {
    
    const [message, setMessage] = useState<string>('')
    const [submitting, setSubmitting] = useState<boolean>(false)
    const [submitted, setSubmitted] = useState<boolean>(false)
    
    const formRef = useRef<HTMLFormElement>(null)
    const nameInputRef = useRef<HTMLInputElement>(null)
    const location = useLocation()

    useEffect(() => {
        if(location.state?.focusForm && nameInputRef.current) {
            nameInputRef.current.focus()
        }
    }, [location.state])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if(!formRef.current || formRef.current?.website.value) return // ignora bots

        const now = new Date().toLocaleString()
        formRef.current.time.value = now

        setSubmitting(true)
        emailjs.sendForm(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            formRef.current!,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        ).then(
            () => {
                const audio = new Audio('/assets/sounds/notification.mp3')
                audio.play()

                setSubmitting(false)
                setSubmitted(true)
                setMessage('')
                formRef.current?.reset()
            },
            (error) => alert("Error: " + error.text)
        )
    }

    return (
        <main className="relative h-screen">
            {/* HEADER with NAVBAR */}
            <Navbar />

            {/* ATMOSPHERE CANVAS */}
            {<div className="fixed inset-0 w-full h-full z-1">
                <ContactCanvas />
            </div>}

            <div className="absolute top-1/2 right-30 -translate-y-1/2 z-3">
                <div className="flex flex-col items-center w-120 p-8 bg-white/5 backdrop-blur-md rounded-xl border-2 border-white/10 shadow-2xl shadow-black/20">
                    <h2 className="text-2xl font-bold mb-4">Share Your Thoughts!</h2>
                    <img src="/assets/images/wavy-line.png" alt="Wavy line" className="h-5 opacity-50 mb-6" />
                    <form 
                        ref={formRef} 
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4 w-full"
                    >
                        <div>
                            <label htmlFor="name" className="text-md text-soft-white">Name</label>
                            <input 
                                ref={nameInputRef}
                                type="text" 
                                id="name" 
                                name="name"
                                required 
                                placeholder="Your name"
                                className="w-full rounded-lg text-lg px-3 py-[6px] bg-soft-white/10 backdrop-blur-md text-soft-white shadow-inner outline-2 outline-transparent transition-all duration-300 focus:outline-soft-white/40" 
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="text-md text-soft-white">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                placeholder="Your email address"
                                className="w-full rounded-lg text-lg px-3 py-[6px] bg-soft-white/10 backdrop-blur-md text-soft-white shadow-inner outline-2 outline-transparent transition-all duration-300 focus:outline-soft-white/40" 
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="message" className="text-md text-soft-white">Message</label>
                            <textarea 
                                id="message"  
                                name="message"
                                placeholder="What's on your mind?"
                                required
                                rows={4}
                                maxLength={2000}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="relative w-full rounded-lg text-lg px-3 py-[6px] bg-soft-white/10 backdrop-blur-md text-soft-white shadow-inner outline-2 outline-transparent transition-all duration-300 focus:outline-soft-white/40" 
                                style={{ resize: 'none' }}
                            />
                            <div className="absolute bottom-2 right-2 text-sm">{message.length}/2000</div>
                        </div>

                        {/* Campo de tempo */}
                        <input type="hidden" name="time" />

                        {/* Honeypot - protege contra bots */}
                        <input
                            type="text"
                            name="website"
                            autoComplete="off"
                            tabIndex={-1}
                            style={{ display: "none" }}
                        />

                        <button 
                            type="submit" 
                            disabled={submitting}
                            className={`circle-fill-btn ${submitted ? 'active' : ''} w-full flex justify-center items-center gap-2 py-[6px] bg-purple-700 text-lg font-semibold rounded-lg cursor-pointer overflow-hidden mt-2`}
                        >
                            {submitting ? (
                                <div className="flex items-center gap-1 h-full py-[6px]" role="status">
                                    <div className="inline-block bg-soft-white size-2 rounded-full animate-up-and-down" style={{ animationDelay: '0ms' }} />
                                    <div className="inline-block bg-soft-white size-2 rounded-full animate-up-and-down" style={{ animationDelay: '150ms' }} />
                                    <div className="inline-block bg-soft-white size-2 rounded-full animate-up-and-down" style={{ animationDelay: '300ms' }} />
                                </div>
                            ) : (
                                submitted ? (
                                    <span className="relative z-1">Thank you!! 🎉</span>
                                ) : (
                                    <>
                                        <span className="relative z-1">Submit</span>
                                        <i className="fa-solid fa-paper-plane fa-sm relative z-1" />
                                    </>
                                )
                            )}
                            
                        </button>
                    </form>
                </div>
            </div>

            <div className="absolute top-0 left-0 w-full h-full z-2 pointer-events-none">
                <Lanyard position={[0, 0, 20]} gravity={[0, -50, 0]} /> 
            </div>

            {/* FOOTER SECTION */}
            <Footer />
        </main>
    )
}
