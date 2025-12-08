import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
const products = [
  {
    id: 1,
    name: "Instant Kombucha Powder Smart-mix (Original)- 3 Billion CFU",
    price: "₹1,350",
    tag: "Best for Everyday Balance",
    desc: " The perfect way to enjoy the gut-loving benefits of kombucha without the hassle of brewing it yourself! Simply mix this convenient powder with water, and voila - you have a delicious and refreshing kombucha drink in seconds. Packed with probiotics and antioxidants, this smart-mix is the ultimate on-the-go solution for a healthy gut and a happy you.",
    image: "src/assets/first.webp",
  },
  {
    id: 2,
    name: "Instant Kombucha Powder Smart-mix (mix-berry flavour)- 3 Billion CFU",
    price: "₹1,350",
    tag: "PM Routine Hero",
    desc: "Introducing our Instant Kombucha Powder Smart-mix in delicious mix-berry flavor! Made with real fruit extracts, this convenient powder mix allows you to enjoy the benefits of kombucha anytime, anywhere. Simply mix with water for a refreshing and fruity beverage that is packed with probiotics and antioxidants. ",
    image: "src/assets/2nd.webp",
  },
  {
    id: 3,
    name: "Instant Kombucha Powder Smart-mix (Peach flavour)- 3 billion CFU",
    price: "₹1,350",
    tag: "On-the-Go Energy",
    desc: "Introducing our Instant Kombucha Powder Smart-mix in Peach flavour! Say goodbye to brewing batches of kombucha and hello to instant refreshment in a glass. Simply mix our powder with water and voila - you've got a delicious and tangy peach-flavored kombucha in seconds. Packed with probiotics and antioxidants, this smart-mix is the perfect pick-me-up for any time of day. ",
    image: "src/assets/3rd.webp",
  },
  {
    id: 3,
    name: "Instant Kefir Powder Smart Mix (spice Punch)- 10 Billion CFU/sachet",
    price: "₹1,800",
    tag: "On-the-Go Energy",
    desc: "Experience the powerful benefits of kefir and Whey with our Instant Whey Kefir Powder Smart Mix in Spice Punch flavor. Our convenient powder blend allows you to easily create your own delicious kefir drink at home in just minutes. Packed with probiotics and nutrients, this smart mix is the perfect addition to your daily routine for a healthy gut and improved digestion.  ",
    image: "src/assets/4th.webp",
  },
];

const ProductsShowcase = () => {
    const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  // scroll se active card choose karo (page ka hi scroll)
  useEffect(() => {
    const handleScroll = () => {
      const distances = cardRefs.current.map((el) => {
        if (!el) return Number.POSITIVE_INFINITY;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const viewportCenter = window.innerHeight / 2;
        return Math.abs(center - viewportCenter);
      });

      const min = Math.min(...distances);
      const newActive = distances.indexOf(min);
      if (newActive !== -1 && newActive !== activeIndex) {
        setActiveIndex(newActive);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  return (
    <section className="relative bg-[#E8EAD8] py-24 sm:py-28">
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section heading */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xl sm:text-sm tracking-[0.25em] uppercase text-[#1E3A3A]/70">
            Featured Blends
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-[#020617]">
            Find the blend your{" "}
            <span className="text-[#0f766e]">gut</span> will love.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4b5563] max-w-2xl">
            Scroll down to explore each Komplyte blend. Cards overlap and fade
            as you move – no extra scroll container, only page scroll.
          </p>
        </div>

        {/* STACKED CARDS – each wrapper full height, inner card sticky */}
        <div className="space-y-24 sm:space-y-28">
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="relative h-[80vh]"
            >
              <div
                className={`
                  sticky top-24 sm:top-28 
                  group rounded-[2.2rem] bg-transparent
                  transition-all duration-500 
                  ${activeIndex === index
                    ? "opacity-100 scale-100"
                    : "opacity-40 scale-[0.96] blur-[1px]"
                  }
                `}
              >
                <div className="grid gap-6 sm:gap-8 md:grid-cols-[1.1fr,1.1fr] items-center">
                  {/* IMAGE LEFT */}
                  <div className="relative">
                    <div
                      className="
                        rounded-[2rem] overflow-hidden 
                        bg-[#f9fafb] 
                        shadow-[0_28px_80px_rgba(15,23,42,0.35)]
                        transition-all duration-500
                        group-hover:-translate-y-2 group-hover:shadow-[0_40px_110px_rgba(15,23,42,0.45)]
                      "
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="
                          w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]
                          object-cover
                          transition-transform duration-500
                          group-hover:scale-[1.03]
                        "
                      />
                    </div>

                    {/* subtle floating shadow / glow below image */}
                    <div
                      className="
                        absolute -bottom-6 left-1/2 -translate-x-1/2 
                        w-40 sm:w-48 h-6 sm:h-7 rounded-full 
                        bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.32),transparent)]
                        opacity-70 group-hover:opacity-100
                        blur-md
                        transition-all duration-500
                      "
                    />
                  </div>

                  {/* INFO RIGHT – glassmorphism */}
                  <div className="relative">
                    <div
                      className="
                        bg-white/12 border border-white/40
                        backdrop-blur-xl 
                        rounded-[2rem]
                        px-6 py-6 sm:px-7 sm:py-7 md:px-8 md:py-8
                        shadow-[0_24px_80px_rgba(15,23,42,0.35)]
                        transition-all duration-500
                        group-hover:-translate-y-1
                      "
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center rounded-full bg-emerald-900/10 text-emerald-900 text-[0.7rem] sm:text-xs font-semibold px-3 py-1 tracking-wide">
                          {product.tag}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-[#020617]">
                          {product.price}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-[1.6rem] font-semibold text-[#020617]">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#020617]">
                        {product.desc}
                      </p>

                      {/* Hover / focus CTA row */}
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                        onClick={() => navigate("/shop")}
                          className="
                            inline-flex items-center justify-center
                            rounded-full px-5 sm:px-6 py-2.5
                            text-xs sm:text-sm font-medium
                            bg-[#020617] text-white
                            shadow-[0_14px_32px_rgba(15,23,42,0.6)]
                            hover:bg-black
                            transition-all duration-300
                            group-hover:translate-y-[-1px]
                          "
                        >
                          View Details
                          <span className="ml-2 text-base leading-none">↗</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* small index indicator bottom-right of card */}
                <div className="mt-4 flex justify-end pr-2 text-[0.7rem] sm:text-xs text-[#6b7280]">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(products.length).padStart(2, "0")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
