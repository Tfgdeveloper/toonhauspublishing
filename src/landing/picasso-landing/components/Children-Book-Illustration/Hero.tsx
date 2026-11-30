import ContactForm from "../ContactForm";
import { useModal } from "../ModalContext";
import StarList from "../StarList";
import { motion } from "framer-motion";

const Red = ({ children }: { children: string }) => <span className="text-[#70167E]">{children}</span>;

export default function Hero() {
  const { openModal } = useModal();
  return (
    <section>
      <div className="pb-glass">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <h1 className="pb-heading">
              ToonHaus Is Here to <span className="text-[#70167E]">Illustrate Your Vision.</span>
            </h1>
            <p className="max-[576px]:text-center">
              At ToonHaus Publishing, we turn your words into captivating visual experiences. Our professional book illustration services help authors transform their ideas, characters, and stories into unforgettable illustrations that connect with readers of all ages.
            </p>
            <p className="max-[576px]:text-center">
              Whether you're creating a magical children's book, an imaginative fantasy story, or an engaging educational book, our talented illustrators bring your vision to life with creativity, precision, and artistic excellence.
            </p>
            {/* NOT IN DOC – old subheading kept, change or remove */}
            <h4 className="mb-[22px] pb-sunday text-[26px] text-black">Here's How We'll Bring Your Story to Life:</h4>
            <StarList
              twoColumns
              items={[
                <><Red>Children's Book Illustrations</Red> – Colorful, expressive artwork that captures young readers' imaginations.</>,
                <><Red>Custom Character Design</Red> – Unique characters that give your story personality and charm.</>,
                <><Red>Storybook Illustrations</Red> – Beautiful visuals that complement your narrative and enhance storytelling.</>,
                <><Red>Cover Illustration & Design</Red> – Eye-catching covers that make your book stand out.</>,
                <><Red>Professional Book Illustration</Red> – High-quality artwork tailored to your genre, audience, and creative vision.</>,
              ]}
            />
            <div className="flex flex-wrap items-center gap-[15px] max-[576px]:justify-center">
              <motion.button
                type="button"
                onClick={openModal}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-orange px-6 py-3 text-[12px] font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(209,129,9,0.75)] outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/40 "
              >
                <span className="pointer-events-none absolute inset-[3px] rounded-full border border-dashed border-white/90" />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-sm transition-transform duration-[1100ms] ease-out group-hover:translate-x-[420%]" />
                <span className="relative">Get a Free Illustration Quote</span>
              </motion.button>

              <motion.a
                href="#services"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-purple px-6 py-3 text-[12px] font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(209,129,9,0.75)] outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/40 "
              >
                <span className="pointer-events-none absolute inset-[3px] rounded-full border border-dashed border-white/90" />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-sm transition-transform duration-[1100ms] ease-out group-hover:translate-x-[420%]" />
                <span className="relative">Explore Our Illustration Services</span>
              </motion.a>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}