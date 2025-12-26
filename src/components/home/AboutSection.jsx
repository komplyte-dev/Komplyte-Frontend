// import React, { useEffect, useRef, useState } from "react";

// const AboutSection = () => {
//   const sectionRef = useRef(null);
//   const [activeLine, setActiveLine] = useState(0);

//   // Sentences -> inko “lines” ki tarah treat kar rahe hain
//   const lines = [
//     '"Join the KOMPLYTE movement. Embracing slow food values, we highlight the power of Prebiotics, Probiotics & Postbiotics from traditional fermented drinks.',
//     'KOMPLYTE encourages mindful consumption and introspection amidst modern life demands.',
//     'Prioritise quality nutrition for overall well-being and a resilient gut microbiome." ',
//     'Eat with intention, live with vitality – one KOMPLYTE sip at a time.'
//   ];

//   // Scroll-based progress -> kitni lines active hongi
//   useEffect(() => {
//     const handleScroll = () => {
//       if (!sectionRef.current) return;

//       const rect = sectionRef.current.getBoundingClientRect();
//       const windowHeight =
//         window.innerHeight || document.documentElement.clientHeight;

//       // Section ka kitna part viewport ke andar aa chuka hai
//       const visibleAmount = windowHeight - rect.top; // jitna part “andar” aaya
//       const totalRange = rect.height + windowHeight * 0.6; // thoda smooth feel ke liye

//       const clamped = Math.min(Math.max(visibleAmount, 0), totalRange);
//       const progress = clamped / totalRange; // 0 → 1

//       const newActive = Math.min(
//         lines.length,
//         Math.floor(progress * (lines.length + 1))
//       );

//       setActiveLine(newActive);
//     };

//     handleScroll(); // initial call
//     window.addEventListener("scroll", handleScroll);
//     window.addEventListener("resize", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//       window.removeEventListener("resize", handleScroll);
//     };
//   }, [lines.length]);

//   const lineProgress =
//     lines.length === 0 ? 0 : (activeLine / lines.length) * 100;

//   return (
//     <section
//       ref={sectionRef}
//       className="relative bg-[#F8F7F3] py-16 sm:py-20 lg:py-24 overflow-hidden"
//     >
//       <div className="relative max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
//         {/* Subtle top divider */}
//         <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C0B89F] to-transparent mb-10 sm:mb-12" />

//         <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
//           {/* LEFT: TEXT + SCROLL REVEAL LINES */}
//           <div className="order-2 lg:order-1">
//             <div className="mb-4">
//               <p className="text-xs sm:text-xl tracking-[0.22em] uppercase text-[#6B7280]">
//                 About Komplyte
//               </p>
//             </div>

//             <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-semibold text-[#111827] mb-6 sm:mb-8">
//               Slow Food For Fast Lives
//             </h2>

//             <div className="relative">
//               {/* LEFT BORDER LINE */}
//               <div className="absolute left-0 top-0 h-full flex items-start">
//                 <div className="w-[2px] sm:w-[3px] bg-[#D4D4D8] rounded-full overflow-hidden">
//                   <div
//                     className="w-full bg-[#111827] rounded-full transition-all duration-500"
//                     style={{ height: `${lineProgress}%` }}
//                   />
//                 </div>
//               </div>

//               {/* LINES */}
//               <div className="pl-5 sm:pl-7 space-y-3 sm:space-y-4 text-2xl">
//                 {lines.map((text, idx) => {
//                   const isActive = idx < activeLine;
//                   return (
//                     <p
//                       key={idx}
//                       className={`text-xl sm:text-base md:text-[1.05rem] leading-relaxed transition-all duration-500 ${
//                         isActive
//                           ? "text-[#111827] opacity-100 translate-y-0"
//                           : "text-[#9CA3AF] opacity-30 translate-y-2"
//                       }`}
//                     >
//                       {text}
//                     </p>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* RIGHT: IMAGE + SMALL BADGE */}
//           <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
//             <div
//               className={`relative w-full max-w-xs sm:max-w-sm md:max-w-md transition-all duration-700 ${
//                 activeLine > 0
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-6"
//               }`}
//             >
//               <div className="rounded-[2.2rem] overflow-hidden shadow-[0_24px_60px_rgba(15,23,42,0.35)] bg-[#E5E7EB]">
//                 {/* TODO: yahan aap apni about wali image lagana */}
//                 <img
//                   src="src\assets\hero-product.png"
//                   alt="KOMPLYTE slow food ritual"
//                   className="w-full h-[260px] sm:h-[320px] md:h-[360px] object-cover"
//                 />
//               </div>

//               {/* Floating badge bottom-left */}
//               <div className="absolute -bottom-6 left-5 sm:left-7 bg-[#F5F3E7]/95 backdrop-blur-sm rounded-2xl px-4 sm:px-5 py-3 shadow-lg max-w-[230px] border border-white/70">
//                 <p className="text-xs sm:text-sm text-[#111827] leading-snug">
//                   Crafted for moments of pause – sip slowly, let your gut catch
//                   up with your day.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;


import React, { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const sectionRef = useRef(null);
  const [activeLine, setActiveLine] = useState(0);

  // Brand-focused messaging lines
  const lines = [
    "Join the KOMPLYTE movement — fermented wellness made modern.",
    "A blend of Prebiotics, Probiotics & Postbiotics for true gut balance.",
    "A healthier microbiome means better mood, better energy, better life.",
    "Slow down — nourish your gut, one KOMPLYTE sip at a time."
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const visibleAmount = windowHeight - rect.top;
      const totalRange = rect.height + windowHeight * 0.4;
      const clamped = Math.min(Math.max(visibleAmount, 0), totalRange);
      const progress = clamped / totalRange;

      const newActive = Math.min(lines.length, Math.floor(progress * (lines.length + 1)));
      setActiveLine(newActive);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [lines.length]);

  const lineProgress = lines.length === 0 ? 0 : (activeLine / lines.length) * 100;

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Top subtle divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-komplyte-secondary/50 to-transparent mb-10 sm:mb-14" />

        <div className="grid gap-14 lg:grid-cols-2 items-center">

          {/* LEFT SIDE: SCROLLING PROGRESS TEXT */}
          <div className="order-2 lg:order-1">
            <p className="font-body text-[15px] tracking-[0.25em] uppercase text-komplyte-primary/70 mb-3">
              About Komplyte
            </p>

            <h2 className="font-brand text-3xl sm:text-4xl font-semibold text-komplyte-primary mb-8">
              Slow Food For Fast Lives
            </h2>

            <div className="relative pl-6 sm:pl-8">

              {/* Progress Line */}
              <div className="absolute left-0 top-0 h-full flex items-start">
                <div className="w-[3px] bg-komplyte-secondary/40 rounded-full overflow-hidden">
                  <div
                    className="w-full bg-komplyte-primary rounded-full transition-all duration-500"
                    style={{ height: `${lineProgress}%` }}
                  />
                </div>
              </div>

              {/* Reveal Lines */}
              <div className="space-y-4">
                {lines.map((text, idx) => {
                  const isActive = idx < activeLine;
                  return (
                    <p
                      key={idx}
                      className={`font-body text-[0.95rem] leading-[1.55rem] transition-all duration-500
                        ${
                          isActive
                            ? "text-komplyte-primary opacity-100 translate-y-0"
                            : "text-komplyte-primary/40 opacity-0 translate-y-2"
                        }
                      `}
                    >
                      {text}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: IMAGE + BADGE */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              className={`relative w-full max-w-xs sm:max-w-sm md:max-w-md transition-all duration-700 ${
                activeLine > 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="rounded-[2rem] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.15)] bg-komplyte-tertiary/50">
                {/* Replace placeholder once real image ready */}
                <img
                  src="src/assets/hero-product.png"
                  alt="Gut wellness ritual"
                  className="w-full h-[260px] sm:h-[320px] md:h-[380px] object-cover"
                />
              </div>

              {/* Badge */}
              <div className="absolute -bottom-6 left-5 sm:left-7 bg-white/85 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl border border-komplyte-secondary/60">
                <p className="font-body text-[11px] sm:text-sm text-komplyte-primary">
                  Wellness designed for modern life's fast pace — with slow food wisdom.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
