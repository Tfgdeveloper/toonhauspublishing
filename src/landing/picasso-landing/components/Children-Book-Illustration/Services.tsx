import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../Reveal";

const SERVICES = [
  {
    title: "Children's Book Illustration",
    image: "/images/landing/illustration.png",
    text: "Create enchanting children's books with vibrant colors, expressive characters, and imaginative scenes that capture young readers' attention.",
  },
  {
    title: "Character Design & Development",
    image: "/images/landing/Character.png",
    text: "Develop distinctive characters with unique appearances, personalities, and expressions that make your story memorable.",
  },
  {
    title: "Storybook & Interior Illustrations",
    image: "/images/landing/writing.png",
    text: "Bring important story moments to life with detailed scene illustrations that complement your manuscript and enrich the reading experience.",
  },
  {
    title: "Book Cover Illustration",
    image: "/images/landing/marketing.png",
    text: "Make a powerful first impression with custom cover artwork that reflects your book's genre, theme, and personality.",
  },
  {
    title: "Black & White Illustrations",
    image: "/images/landing/Black-White.png",
    text: "Add elegance and clarity to your book with professional line art, pencil-style illustrations, and monochrome visuals.",
  },
  {
    title: "Book Layout & Illustration Formatting",
    image: "/images/landing/editing.png", 
    text: "Prepare your illustrated pages with carefully arranged artwork and text for a polished, reader-friendly book interior.",
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <div id="services" className="w-full scroll-mt-6 overflow-x-clip">
      <Reveal as="section" from="left">
        <div className="pb-glass">
          <div className="text-center">
            <h3 className="pb-heading text-center text-[28px] md:text-[42px]">
              <span className="text-[#70167E]">All-in-One Illustration Solutions</span>
            </h3>
            <p>
              From the first creative concept to the final illustrated page, ToonHaus Publishing offers a complete range of book illustration services to help authors bring their stories to life.
            </p>
          </div>

          <div className="mt-4 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => {
              const white = i % 2 === 1; 
              return (
                <Reveal key={s.title} from="right" delay={(i % 3) * 0.2}>
                  <div
                    className={`h-full rounded-[10px] border-2 border-white p-6 text-center shadow-[0_4px_30px_rgba(0,0,0,.1)] ${white ? "bg-white" : "bg-[#70167E] [&_h4]:text-white [&_p]:text-white"
                      }`}
                  >
                    <div className="mx-auto mb-4 flex h-[96px] w-[96px] items-center justify-center">
                      <motion.img
                        src={s.image}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="h-[84px] w-auto object-contain"
                        animate={reduceMotion ? undefined : { scale: [1, 1.12, 1] }}
                        transition={{
                          duration: 2.4,
                          ease: "easeInOut",
                          repeat: Infinity,
                          delay: i * 0.3, 
                        }}
                      />
                    </div>
                    <h4 className="mb-3 pb-sunday text-2xl text-black">{s.title}</h4>
                    <p className="mb-0">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  );
}