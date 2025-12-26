// import React, { useEffect, useState } from "react";
// import { ReactTyped } from "react-typed";
// const headingWords = ["Support", "your", "Gut,", "Support", "your", "Health"];

// const HomeHero = () => {
//   const [isVisible, setIsVisible] = useState({
//     topTagline: false,
//     heading: false,
//     mainImage: false,
//     button: false,
//     backgroundWord: false,
//   });

  
//   const [wordIndex, setWordIndex] = useState(0); // split-word animation

//   useEffect(() => {
//     const timers = [
//       setTimeout(() => setIsVisible((p) => ({ ...p, topTagline: true })), 150),
//       setTimeout(() => setIsVisible((p) => ({ ...p, heading: true })), 350),
//       setTimeout(() => setIsVisible((p) => ({ ...p, mainImage: true })), 650),
//       setTimeout(() => setIsVisible((p) => ({ ...p, button: true })), 950),
//       setTimeout(
//         () => setIsVisible((p) => ({ ...p, backgroundWord: true })),
//         1200
//       ),
//     ];

//     return () => timers.forEach((t) => clearTimeout(t));
//   }, []);

//   // Split-word animation
//   useEffect(() => {
//     if (!isVisible.heading) return;

//     let i = 0;
//     const interval = setInterval(() => {
//       i++;
//       setWordIndex(i);
//       if (i >= headingWords.length) clearInterval(interval);
//     }, 180);

//     return () => clearInterval(interval);
//   }, [isVisible.heading]);

//   const bgWord = "KOMPLYTE";

//   return (
//     <section className="relative min-h-[90vh] bg-[#F8F7F3] overflow-hidden pb-12 sm:pb-20">
//       {/* BACKGROUND KOMPLYTE LETTER BY LETTER */}
//       <div className="pointer-events-none select-none absolute inset-x-0 bottom-[-2rem] flex justify-center">
//         <h2 className="pointer-events-none hero-bg-word absolute inset-x- bottom-[6vw] flex justify-center text-[16vw] font-black uppercase leading-none text-[#b0c59a]">
//           {bgWord.split("").map((letter, index) => (
//             <span
//               key={index}
//               className={`inline-block transition-all duration-500 ${
//                 isVisible.backgroundWord
//                   ? "opacity-60 translate-y-0"
//                   : "opacity-0 translate-y-5"
//               }`}
//               style={{ transitionDelay: `${index * 110}ms` }}
//             >
//               {letter}
//             </span>
//           ))}
//         </h2>
//       </div>

//       <div className="relative max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 z-10">
//         {/* TYPED TAGLINE */}
//         <div
//           className={`flex flex-col items-center gap-1 mb-10 transition-all duration-700 transform ${
//             isVisible.topTagline
//               ? "opacity-100 translate-y-0"
//               : "opacity-0 -translate-y-3"
//           }`}
//         >
//           <div className="text-[0.8rem] sm:text-sm md:text-xl tracking-[0.25em] uppercase text-[#1E3A3A] text-center">
//             <ReactTyped
//               strings={["Gut Harmony in Every Pocket...."]}
//               typeSpeed={40}
//               backSpeed={0}
//               showCursor={false}
//               loop={false}
//             />
//           </div>
//         </div>

//         {/* GRID LAYOUT */}
//         <div className="grid gap-10 lg:grid-cols-[1.1fr,1.2fr] items-center">
//           {/* LEFT CONTENT */}
//           <div className="space-y-6 text-center lg:text-left px-2 sm:px-0">
//             {/* SPLIT WORD ANIMATION HEADING */}
//             <div
//               className={`transition-all duration-700 ${
//                 isVisible.heading
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-4"
//               }`}
//             >
//               <h1 className="text-[2.3rem] sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.6rem] font-bold leading-[1.1] text-[#111827] tracking-[0.06em] flex flex-wrap gap-x-4 gap-y-2 justify-center lg:justify-start">
//                 {headingWords.map((word, index) => (
//                   <span
//                     key={word + index}
//                     className={`inline-block transition-all duration-500 ${
//                       wordIndex > index
//                         ? "opacity-100 translate-y-0"
//                         : "opacity-0 translate-y-3"
//                     }`}
//                   >
//                     {word}
//                   </span>
//                 ))}
//               </h1>

//               <p className="mt-4 text-sm sm:text-base md:text-lg text-[#374151] max-w-md mx-auto lg:mx-0">
//                 “Support your Gut, Support your Health – anywhere, anytime.”
//                 Natural probiotic blends crafted for healthier digestion and a
//                 strong microbiome.
//               </p>
//             </div>

//             {/* BUTTON */}
//             <div
//               className={`flex justify-center lg:justify-start transition-all duration-700 delay-150 transform ${
//                 isVisible.button
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-4"
//               }`}
//             >
//               <button className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-8 sm:px-9 py-3 sm:py-3.5 text-sm md:text-base font-medium text-white shadow-[0_14px_30px_rgba(0,0,0,0.25)] hover:bg-black hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)] hover:-translate-y-[1px] active:translate-y-0 transition-all">
//                 Shop Products
//                 <span className="text-lg leading-none">↗</span>
//               </button>
//             </div>
//           </div>

//           {/* IMAGE RIGHT */}
//           {/* CENTER: MAIN HERO IMAGE */}
//           <div className="relative flex justify-center lg:justify-center">
//             <div
//               className={`transition-all duration-[900ms] ease-out ${
//                 isVisible.mainImage
//                   ? "opacity-100 translate-y-0 scale-100"
//                   : "opacity-0 translate-y-6 scale-95"
//               }`}
//             >
//               {/* FLOATING WRAPPER */}
//               <div className="animate-float-slow">
//                 {/* 3D wrapper */}
//                 <div className="group [perspective:1200px]">
//                   <div
//                     className="
//             relative rounded-[2.5rem] overflow-hidden bg-white 
//             shadow-[0_30px_80px_rgba(0,0,0,0.45)]
//             transition-all duration-500 ease-[cubic-bezier(.03,.98,.52,.99)]
//             group-hover:rotate-x-[8deg] group-hover:rotate-y-[-8deg]
//             group-hover:shadow-[0_45px_120px_rgba(0,0,0,0.65)]
//             group-hover:-translate-y-1
//           "
//                     style={{
//                       transformStyle: "preserve-3d",
//                     }}
//                   >
//                     {/* IMAGE */}
//                     <img
//                       src="src/assets/hero-small.png"
//                       alt="Komplyte wellness drink"
//                       className="
//               w-[230px] h-[340px] 
//               sm:w-[260px] sm:h-[380px] 
//               md:w-[350px] md:h-[460px] 
//               lg:w-[380px] lg:h-[520px] 
//               object-cover
//               transition-transform duration-500
//               group-hover:scale-[1.05]
//             "
//                     />

//                     {/* FLOAT GLOW ON HOVER */}
//                     <div
//                       className="
//               absolute inset-0 
//               bg-gradient-to-br from-white/15 via-transparent to-transparent
//               opacity-0 group-hover:opacity-100
//               transition-opacity duration-500
//               pointer-events-none
//             "
//                     ></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HomeHero;

// import React, { useEffect, useState } from "react";
// import { ReactTyped } from "react-typed";

// const headingWords = ["Support", "your", "Gut,", "Support", "your", "Health"];

// const HomeHero = () => {
//   const [isVisible, setIsVisible] = useState({
//     topTagline: false,
//     heading: false,
//     mainImage: false,
//     button: false,
//     backgroundWord: false,
//   });

//   const [wordIndex, setWordIndex] = useState(0);

//   useEffect(() => {
//     const timers = [
//       setTimeout(() => setIsVisible((p) => ({ ...p, topTagline: true })), 150),
//       setTimeout(() => setIsVisible((p) => ({ ...p, heading: true })), 350),
//       setTimeout(() => setIsVisible((p) => ({ ...p, mainImage: true })), 650),
//       setTimeout(() => setIsVisible((p) => ({ ...p, button: true })), 950),
//       setTimeout(() => setIsVisible((p) => ({ ...p, backgroundWord: true })), 1200),
//     ];
//     return () => timers.forEach((t) => clearTimeout(t));
//   }, []);

//   useEffect(() => {
//     if (!isVisible.heading) return;
//     let i = 0;
//     const interval = setInterval(() => {
//       i++;
//       setWordIndex(i);
//       if (i >= headingWords.length) clearInterval(interval);
//     }, 180);
//     return () => clearInterval(interval);
//   }, [isVisible.heading]);

//   const bgWord = "KOMPLYTE";

//   return (
//     <section className="relative min-h-[92vh] bg-white overflow-hidden pb-12 sm:pb-20">

//       {/* BACKGROUND TEXT */}
//       <div className="pointer-events-none select-none absolute inset-x-0 bottom-[-2rem] flex justify-center">
//         <h2 className="pointer-events-none   absolute bottom-[1vw] text-[16vw] font-brand font-semibold uppercase tracking-wider text-komplyte-lime">
//           {bgWord.split("").map((letter, index) => (
//             <span
//               key={index}
//               className={`inline-block transition-all duration-500 ${
//                 isVisible.backgroundWord
//                   ? "opacity-[0.15] translate-y-0"
//                   : "opacity-0 translate-y-3"
//               }`}
//               style={{ transitionDelay: `${index * 110}ms` }}
//             >
//               {letter}
//             </span>
//           ))}
//         </h2>
//       </div>

//       {/* CONTENT */}
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 z-10">

//         {/* TOP TAGLINE */}
//         <div
//           className={`flex justify-center mb-8 transition-all duration-700 ${
//             isVisible.topTagline ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
//           }`}
//         >
//           <div className="font-body text-[0.8rem] sm:text-sm md:text-base tracking-[0.22em] uppercase text-komplyte-primary/80 text-center">
//             <ReactTyped
//               strings={["Gut Harmony in Every Pocket ...."]}
//               typeSpeed={40}
//               showCursor={false}
//             />
//           </div>
//         </div>

//         {/* GRID LAYOUT */}
//         <div className="grid gap-14 lg:grid-cols-2 items-center">

//           {/* LEFT TEXT */}
//           <div className="text-center lg:text-left">
//             <div
//               className={`transition-all duration-700 ${
//                 isVisible.heading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
//               }`}
//             >
//               {/* SPLIT HEADING */}
//               <h1 className="font-brand font-semibold text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.05] text-komplyte-primary flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-2">
//                 {headingWords.map((word, index) => (
//                   <span
//                     key={word + index}
//                     className={`inline-block transition-all duration-500 ${
//                       wordIndex > index
//                         ? "opacity-100 translate-y-0"
//                         : "opacity-0 translate-y-2"
//                     }`}
//                   >
//                     {word}
//                   </span>
//                 ))}
//               </h1>

//               <p className="font-body mt-4 text-[0.95rem] sm:text-base md:text-lg text-komplyte-primary/80 max-w-md mx-auto lg:mx-0">
//                 “Natural probiotic blends crafted for healthier digestion and a strong microbiome.”
//               </p>
//             </div>

//             {/* CTA BUTTON */}
//             <div
//               className={`mt-7 flex justify-center lg:justify-start transition-all duration-700 ${
//                 isVisible.button ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
//               }`}
//             >
//               <button className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-[0.22em] rounded-full bg-komplyte-primary text-komplyte-secondary px-9 py-3 shadow-lg hover:bg-komplyte-secondary hover:text-komplyte-primary hover:shadow-xl hover:-translate-y-[2px] active:translate-y-0 transition-all">
//                 Shop Now ↗
//               </button>
//             </div>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="flex justify-center lg:justify-end">
//             <div
//               className={`transition-all duration-[900ms] ease-out ${
//                 isVisible.mainImage
//                   ? "opacity-100 translate-y-0 scale-100"
//                   : "opacity-0 translate-y-6 scale-95"
//               }`}
//             >
//               <div className="animate-float-slow group [perspective:1200px]">
//                 <div
//                   className="relative rounded-[2.5rem] bg-white shadow-[0_30px_70px_rgba(0,0,0,0.28)] overflow-hidden transition-all duration-500 group-hover:rotate-x-[6deg] group-hover:rotate-y-[-6deg] group-hover:shadow-[0_35px_90px_rgba(0,0,0,0.38)]"
//                   style={{ transformStyle: "preserve-3d" }}
//                 >
//                   <img
//                     src="src/assets/hero-small.png"
//                     alt="Komplyte Instant Drink"
//                     className="w-[240px] h-[350px] sm:w-[280px] sm:h-[400px] md:w-[350px] md:h-[480px] object-cover group-hover:scale-[1.05] transition-transform duration-500"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default HomeHero;

import React, { useEffect, useState } from "react";
import { ReactTyped } from "react-typed";

const headingWords = ["Support", "your", "Gut,", "Support", "your", "Health"];

const HomeHero = () => {
  const [isVisible, setIsVisible] = useState({
    topTagline: false,
    heading: false,
    mainImage: false,
    button: false,
    backgroundWord: false,
  });

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setIsVisible((p) => ({ ...p, topTagline: true })), 150),
      setTimeout(() => setIsVisible((p) => ({ ...p, heading: true })), 350),
      setTimeout(() => setIsVisible((p) => ({ ...p, mainImage: true })), 650),
      setTimeout(() => setIsVisible((p) => ({ ...p, button: true })), 950),
      setTimeout(() => setIsVisible((p) => ({ ...p, backgroundWord: true })), 1200),
    ];
    return () => timers.forEach((t) => clearTimeout(t));
  }, []);

  useEffect(() => {
    if (!isVisible.heading) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setWordIndex(i);
      if (i >= headingWords.length) clearInterval(interval);
    }, 180);
    return () => clearInterval(interval);
  }, [isVisible.heading]);

  const bgWord = "KOMPLYTE";

  return (
    <section className="relative min-h-[100vh] bg-white overflow-hidden pb-16 sm:pb-20">

      {/* BACKGROUND TEXT */}
      <div className="pointer-events-none select-none absolute inset-x-0 bottom-[-1.5rem] flex justify-center">
        <h2 className="font-brand absolute bottom-[4vw] text-[24vw] sm:text-[16vw] font-semibold uppercase tracking-wider text-komplyte-lime opacity-[0.15] leading-none">
          {bgWord.split("").map((letter, index) => (
            <span
              key={index}
              className={`inline-block transition-all duration-500 ${
                isVisible.backgroundWord
                  ? "translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
              style={{ transitionDelay: `${index * 110}ms` }}
            >
              {letter}
            </span>
          ))}
        </h2>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 z-10">

        {/* TAGLINE */}
        <div
          className={`flex justify-center mb-6 transition-all duration-700 ${
            isVisible.topTagline ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          <div className="font-body text-[10px] sm:text-sm md:text-base tracking-[0.25em] uppercase text-komplyte-primary/80 text-center">
            <ReactTyped
              strings={["Gut Harmony in Every Pocket ...."]}
              typeSpeed={40}
              showCursor={false}
            />
          </div>
        </div>

        {/* GRID CONTENT */}
        <div className="grid gap-14 lg:grid-cols-2 items-center">

          {/* LEFT TEXT */}
          <div className="text-center lg:text-left">
            <div
              className={`transition-all duration-700 ${
                isVisible.heading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              <h1 className="font-brand font-semibold text-[2.1rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.08] text-komplyte-primary flex flex-wrap justify-center lg:justify-start gap-x-2 gap-y-2">
                {headingWords.map((word, index) => (
                  <span
                    key={word + index}
                    className={`inline-block transition-all duration-500 ${
                      wordIndex > index
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </h1>

              <p className="font-body mt-3 sm:mt-4 text-[12px] sm:text-base md:text-lg text-komplyte-primary/80 max-w-sm mx-auto lg:mx-0">
                “Natural probiotic blends crafted for healthier digestion and a strong microbiome.”
              </p>
            </div>

            {/* BUTTON */}
            <div
              className={`mt-6 flex justify-center lg:justify-start transition-all duration-700 ${
                isVisible.button ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              <button className="inline-flex items-center gap-2 font-body text-xs sm:text-sm uppercase tracking-[0.22em] px-7 sm:px-9 py-3 rounded-full bg-komplyte-primary text-komplyte-secondary shadow-lg hover:bg-komplyte-secondary hover:text-komplyte-primary hover:shadow-xl hover:-translate-y-[2px] active:translate-y-0 transition-all">
                Shop Now ↗
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE (UNCHANGED + RESPONSIVE) */}
          <div className="flex justify-center lg:justify-end">
            <div
              className={`transition-all duration-[900ms] ease-out ${
                isVisible.mainImage
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-6 scale-95"
              }`}
            >
              <div className="animate-float-slow group [perspective:1200px]">
                <div
                  className="relative rounded-[1.7rem] sm:rounded-[2.5rem] bg-white shadow-[0_30px_70px_rgba(0,0,0,0.28)] overflow-hidden transition-all duration-500 group-hover:rotate-x-[6deg] group-hover:rotate-y-[-6deg] group-hover:shadow-[0_35px_90px_rgba(0,0,0,0.38)]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <img
                    src="src/assets/hero-small.png"
                    alt="Komplyte Instant Drink"
                    className="w-[180px] h-[260px] sm:w-[280px] sm:h-[400px] md:w-[350px] md:h-[480px] object-cover group-hover:scale-[1.05] transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeHero;
