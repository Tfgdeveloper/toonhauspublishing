import { Link } from "react-router-dom";

import { useModal } from "../ModalContext";
import Reveal from "../Reveal";
import { motion } from "framer-motion";

export default function TrustSection() {
  const { openModal } = useModal();
  return (
    <Reveal as="section" from="right">
      <div className="pb-glass">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <img src="/images/Blog-1.png" alt="Illustrated children’s books" width={671} height={710} className="mx-auto h-auto max-w-full rounded-xl border border-3 border-[#70167E]" />
          <div>
            <h3 className="pb-heading text-[28px] md:text-[42px]">
              Your Manuscript Is a <span className="text-[#70167E]">Masterpiece</span> (With Our Little Magic)
            </h3>
            <p className="max-[576px]:text-center">
              Every author has a unique vision, and our goal is to help you express it through exceptional illustration. At ToonHaus Publishing, we take the time to understand your story, its characters, and the emotions you want your readers to feel. Our illustrators combine artistic creativity with storytelling expertise to create artwork that feels natural, meaningful, and memorable.
            </p>
            <p className="max-[576px]:text-center">
              We understand that your book is more than a collection of pages; it's a creative achievement you're proud of. That's why we focus on quality, attention to detail, and a personalized approach to every project. Whether you need a few illustrations or a complete illustrated book, we're here to help you create something truly special.
            </p>
            <div className="flex flex-wrap items-center gap-[15px] max-[576px]:justify-center">
              <Link to="tel:+19498282170">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-orange px-6 py-3 text-[12px] font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(209,129,9,0.75)] outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/40 "
                >
                  <span className="pointer-events-none absolute inset-[3px] rounded-full border border-dashed border-white/90" />
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-sm transition-transform duration-[1100ms] ease-out group-hover:translate-x-[420%]" />
                  <span className="relative">Give Us a Call</span>
                </motion.button>
              </Link>

              <motion.button
                type="button"
                onClick={openModal}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-purple px-6 py-3 text-[12px] font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(209,129,9,0.75)] outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/40 "
              >
                <span className="pointer-events-none absolute inset-[3px] rounded-full border border-dashed border-white/90" />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-sm transition-transform duration-[1100ms] ease-out group-hover:translate-x-[420%]" />
                <span className="relative">Talk to Experts</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}