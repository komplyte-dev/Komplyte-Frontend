import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AboutHero() {
  const [isVisible, setIsVisible] = useState(false);

  // Scroll Motion
  const { scrollYProgress } = useScroll();
  const textParallax = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center scale-110 opacity-90 transition-all duration-[2000ms] ease-out"
        style={{
          backgroundImage: "url('/src/assets/about-hero.avif')",
          transform: isVisible ? "scale(1)" : "scale(1.2)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
      </div>

      {/* Main Content */}
      <div className="relative h-full flex flex-col justify-center px-6 md:px-16 lg:px-28">

        {/* Big Title */}
        <h1
          className={`
            text-[3.8rem] sm:text-[5rem] md:text-[6rem] lg:text-[7.5rem]
            font-serif font-semibold tracking-tight text-white
            transition-all duration-[1500ms]
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          KOMPLYTE
        </h1>

        {/* Parallax Text Block */}
        <motion.div
          style={{ y: textParallax }}
          className={`
            max-w-xl mt-6 text-gray-200 leading-relaxed text-lg md:text-xl
            transition-all duration-[1500ms] delay-300
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
        >
          <p className="mb-5">
            KOMPLYTE is a microbiome-conscious brand that celebrates the power of gut 
            wellness. Our belief is simple — nourish the inside, glow on the outside.
          </p>

          <p>
            With scientifically balanced prebiotics, probiotics & postbiotics, we empower
            every individual to take charge of their health through mindful consumption,
            daily rituals, and natural nourishment.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
