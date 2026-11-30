import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

import "../picasso-landing/picasso-landing.css";
import { ModalContext } from "../picasso-landing/components/ModalContext";
import Navbar from "../picasso-landing/components/Children-Book-Illustration/Navbar";
import Hero from "../picasso-landing/components/Children-Book-Illustration/Hero";
import StorySection from "../picasso-landing/components/Children-Book-Illustration/StorySection";
import TrustSection from "../picasso-landing/components/Children-Book-Illustration/TrustSection";
import PortfolioCarousel from "../picasso-landing/components/Children-Book-Illustration/PortfolioCarousel";
import AuthorsGrid from "../picasso-landing/components/Children-Book-Illustration/AuthorsGrid";
import VideoReviews from "../picasso-landing/components/Children-Book-Illustration/VideoReviews";
import Services from "../picasso-landing/components/Children-Book-Illustration/Services";
import Inspire from "../picasso-landing/components/Children-Book-Illustration/Inspire";
import Process from "../picasso-landing/components/Children-Book-Illustration/Process";
import Testimonials from "../picasso-landing/components/Children-Book-Illustration/Testimonials";
import Footer from "../picasso-landing/components/Children-Book-Illustration/Footer";
import PromoModal from "../picasso-landing/components/PromoModal";
import StickyCTA from "../picasso-landing/components/StickyCTA";
import LiveChat from "@/component/Integrations/LiveChat";

const AUTO_OPEN_MS = 20_000; 

export default function Bookillustration() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Children's Book Publishing | Toon Haus Publishing";
    const id = setTimeout(openModal, AUTO_OPEN_MS);
    return () => {
      clearTimeout(id);
      document.title = prevTitle;
    };
  }, [openModal]);

  return (
    <MotionConfig reducedMotion="user">
      <ModalContext.Provider value={{ openModal }}>
        <div className="pb-landing">
          <LiveChat />
          <Navbar />
          <main>
            <Hero />
            <StorySection />
            <TrustSection />
            <PortfolioCarousel />
            <AuthorsGrid />
            <VideoReviews />
            <Services />
            <Inspire />
            <Process />
            <Testimonials />
          </main>
          <Footer />
          <StickyCTA />
          <PromoModal open={modalOpen} onClose={closeModal} />
        </div>
      </ModalContext.Provider>
    </MotionConfig>
  );
}