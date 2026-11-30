import Services from "./components/Services";
import Trust from "./components/Trust";
import Testimonials from "./components/Testimonials";
import Illustrations from "./components/illustration";
import PortfolioSection from "./components/Portfolio";
import About from "./components/AboutUs";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StickyCTA from "../picasso-landing/components/StickyCTA";
import LiveChat from "@/component/Integrations/LiveChat";

export default function Bookpublishing() {
    return (
        <>
            <LiveChat />
            <Navbar />
            <Hero />
            <Services />
            <About />
            <Trust />
            <PortfolioSection />
            <Testimonials />
            <Illustrations />
            <Footer />
            <StickyCTA />
        </>
    );
}