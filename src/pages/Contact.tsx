import ContactCanvas from "../canvas/ContactCanvas";
import Footer from "../ui/components/Footer";
import Navbar from "../ui/components/Navbar";

export default function Contact() {
    return (
        <main className="relative h-screen">
            {/* HEADER with NAVBAR */}
            <Navbar />

            {/* ATMOSPHERE CANVAS */}
            <div className="fixed inset-0 w-full h-full">
                <ContactCanvas />
            </div>

            {/* FOOTER SECTION */}
            <Footer />
        </main>
    )
}
