// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// const products = [
//   {
//     id: 1,
//     name: "Instant Kombucha Powder Smart-mix (Original)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "Best for Everyday Balance",
//     desc: " The perfect way to enjoy the gut-loving benefits of kombucha without the hassle of brewing it yourself! Simply mix this convenient powder with water, and voila - you have a delicious and refreshing kombucha drink in seconds. Packed with probiotics and antioxidants, this smart-mix is the ultimate on-the-go solution for a healthy gut and a happy you.",
//     image: "src/assets/first.webp",
//   },
//   {
//     id: 2,
//     name: "Instant Kombucha Powder Smart-mix (mix-berry flavour)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "PM Routine Hero",
//     desc: "Introducing our Instant Kombucha Powder Smart-mix in delicious mix-berry flavor! Made with real fruit extracts, this convenient powder mix allows you to enjoy the benefits of kombucha anytime, anywhere. Simply mix with water for a refreshing and fruity beverage that is packed with probiotics and antioxidants. ",
//     image: "src/assets/2nd.webp",
//   },
//   {
//     id: 3,
//     name: "Instant Kombucha Powder Smart-mix (Peach flavour)- 3 billion CFU",
//     price: "₹1,350",
//     tag: "On-the-Go Energy",
//     desc: "Introducing our Instant Kombucha Powder Smart-mix in Peach flavour! Say goodbye to brewing batches of kombucha and hello to instant refreshment in a glass. Simply mix our powder with water and voila - you've got a delicious and tangy peach-flavored kombucha in seconds. Packed with probiotics and antioxidants, this smart-mix is the perfect pick-me-up for any time of day. ",
//     image: "src/assets/3rd.webp",
//   },
//   {
//     id: 3,
//     name: "Instant Kefir Powder Smart Mix (spice Punch)- 10 Billion CFU/sachet",
//     price: "₹1,800",
//     tag: "On-the-Go Energy",
//     desc: "Experience the powerful benefits of kefir and Whey with our Instant Whey Kefir Powder Smart Mix in Spice Punch flavor. Our convenient powder blend allows you to easily create your own delicious kefir drink at home in just minutes. Packed with probiotics and nutrients, this smart mix is the perfect addition to your daily routine for a healthy gut and improved digestion.  ",
//     image: "src/assets/4th.webp",
//   },
// ];

// const ProductsShowcase = () => {
//     const navigate = useNavigate();
//   const [activeIndex, setActiveIndex] = useState(0);
//   const cardRefs = useRef([]);

//   // scroll se active card choose karo (page ka hi scroll)
//   useEffect(() => {
//     const handleScroll = () => {
//       const distances = cardRefs.current.map((el) => {
//         if (!el) return Number.POSITIVE_INFINITY;
//         const rect = el.getBoundingClientRect();
//         const center = rect.top + rect.height / 2;
//         const viewportCenter = window.innerHeight / 2;
//         return Math.abs(center - viewportCenter);
//       });

//       const min = Math.min(...distances);
//       const newActive = distances.indexOf(min);
//       if (newActive !== -1 && newActive !== activeIndex) {
//         setActiveIndex(newActive);
//       }
//     };

//     handleScroll();
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [activeIndex]);

//   return (
//     <section className="relative bg-[#F8F7F3] py-24 sm:py-28">
//       <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
//         {/* Section heading */}
//         <div className="mb-12 sm:mb-16">
//           <p className="text-xl sm:text-sm tracking-[0.25em] uppercase text-[#1E3A3A]/70">
//             Featured Blends
//           </p>
//           <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-[#020617]">
//             Find the blend your{" "}
//             <span className="text-[#b0c59a]">gut</span> will love.
//           </h2>
//           <p className="mt-3 text-sm sm:text-base text-[#4b5563] max-w-2xl">
//             Scroll down to explore each Komplyte blend. Cards overlap and fade
//             as you move – no extra scroll container, only page scroll.
//           </p>
//         </div>

//         {/* STACKED CARDS – each wrapper full height, inner card sticky */}
//         <div className="space-y-24 sm:space-y-28">
//           {products.map((product, index) => (
//             <div
//               key={product.id}
//               ref={(el) => (cardRefs.current[index] = el)}
//               className="relative h-[80vh]"
//             >
//               <div
//                 className={`
//                   sticky top-24 sm:top-28
//                   group rounded-[2.2rem] bg-transparent
//                   transition-all duration-500
//                   ${activeIndex === index
//                     ? "opacity-100 scale-100"
//                     : "opacity-40 scale-[0.96] blur-[1px]"
//                   }
//                 `}
//               >
//                 <div className="grid gap-6 sm:gap-8 md:grid-cols-[1.1fr,1.1fr] items-center">
//                   {/* IMAGE LEFT */}
//                   <div className="relative">
//                     <div
//                       className="
//                         rounded-[2rem] overflow-hidden
//                         bg-[#f9fafb]
//                         shadow-[0_28px_80px_rgba(15,23,42,0.35)]
//                         transition-all duration-500
//                         group-hover:-translate-y-2 group-hover:shadow-[0_40px_110px_rgba(15,23,42,0.45)]
//                       "
//                     >
//                       <img
//                         src={product.image}
//                         alt={product.name}
//                         className="
//                           w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]
//                           object-cover
//                           transition-transform duration-500
//                           group-hover:scale-[1.03]
//                         "
//                       />
//                     </div>

//                     {/* subtle floating shadow / glow below image */}
//                     <div
//                       className="
//                         absolute -bottom-6 left-1/2 -translate-x-1/2
//                         w-40 sm:w-48 h-6 sm:h-7 rounded-full
//                         bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.32),transparent)]
//                         opacity-70 group-hover:opacity-100
//                         blur-md
//                         transition-all duration-500
//                       "
//                     />
//                   </div>

//                   {/* INFO RIGHT – glassmorphism */}
//                   <div className="relative">
//                     <div
//                       className="
//                         bg-white/12 border border-white/40
//                         backdrop-blur-xl
//                         rounded-[2rem]
//                         px-6 py-6 sm:px-7 sm:py-7 md:px-8 md:py-8
//                         shadow-[0_24px_80px_rgba(15,23,42,0.35)]
//                         transition-all duration-500
//                         group-hover:-translate-y-1
//                       "
//                     >
//                       <div className="flex items-center justify-between gap-3 mb-3">
//                         <span className="inline-flex items-center rounded-full bg-emerald-900/10 text-emerald-900 text-[0.7rem] sm:text-xs font-semibold px-3 py-1 tracking-wide">
//                           {product.tag}
//                         </span>
//                         <span className="text-sm sm:text-base font-semibold text-[#020617]">
//                           {product.price}
//                         </span>
//                       </div>

//                       <h3 className="text-xl sm:text-2xl md:text-[1.6rem] font-semibold text-[#020617]">
//                         {product.name}
//                       </h3>

//                       <p className="mt-3 text-sm sm:text-base text-[#020617]">
//                         {product.desc}
//                       </p>

//                       {/* Hover / focus CTA row */}
//                       <div className="mt-5 flex flex-wrap items-center gap-3">
//                         <button
//                         onClick={() => navigate("/shop")}
//                           className="
//                             inline-flex items-center justify-center
//                             rounded-full px-5 sm:px-6 py-2.5
//                             text-xs sm:text-sm font-medium
//                             bg-[#020617] text-white
//                             shadow-[0_14px_32px_rgba(15,23,42,0.6)]
//                             hover:bg-black
//                             transition-all duration-300
//                             group-hover:translate-y-[-1px]
//                           "
//                         >
//                           View Details
//                           <span className="ml-2 text-base leading-none">↗</span>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* small index indicator bottom-right of card */}
//                 <div className="mt-4 flex justify-end pr-2 text-[0.7rem] sm:text-xs text-[#6b7280]">
//                   {String(index + 1).padStart(2, "0")} /{" "}
//                   {String(products.length).padStart(2, "0")}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductsShowcase;

// import { useNavigate } from "react-router-dom";

// const products = [
//   {
//     id: 1,
//     name: "Instant Kombucha Powder Smart-mix (Original)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "Best for Everyday Balance",
//     desc: "The perfect way to enjoy the gut-loving benefits of kombucha.",
//     image: "src/assets/first.webp",
//   },
//   {
//     id: 2,
//     name: "Instant Kombucha Powder Smart-mix (Mix Berry)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "PM Routine Hero",
//     desc: "Real fruit extracts with probiotics and antioxidants.",
//     image: "src/assets/2nd.webp",
//   },
//   {
//     id: 3,
//     name: "Instant Kombucha Powder Smart-mix (Peach)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "On-the-Go Energy",
//     desc: "Instant peach kombucha with gut-friendly probiotics.",
//     image: "src/assets/3rd.webp",
//   },
//   {
//     id: 4,
//     name: "Instant Kefir Powder Smart Mix (Spice Punch)",
//     price: "₹1,800",
//     tag: "High Potency",
//     desc: "Powerful kefir + whey blend for digestion.",
//     image: "src/assets/4th.webp",
//   },
// ];

// export default function ProductsShowcase() {
//   const navigate = useNavigate();

//   return (
//     <section className="bg-[#F8F7F3] py-28 overflow-hidden">
//       {/* Heading */}
//       <div className="max-w-7xl mx-auto px-6 mb-14">
//         <p className="text-sm tracking-[0.25em] uppercase text-[#1E3A3A]/70">
//           Featured Blends
//         </p>
//         <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#020617]">
//           Find the blend your <span className="text-[#b0c59a]">gut</span> will love
//         </h2>
//       </div>

//       {/* Carousel */}
//       <div className="relative overflow-hidden">
//         <div className="flex gap-10 animate-carousel hover:[animation-play-state:paused]">
//           {[...products, ...products].map((item, i) => (
//             <div
//               key={i}
//               className="group relative w-[360px] h-[520px] rounded-[2.5rem] overflow-hidden flex-shrink-0"
//             >
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
//               />

//               {/* Data */}
//               <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
//                 <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/80 text-[#020617] font-medium">
//                   {item.tag}
//                 </span>
//                 <h3 className="mt-2 text-[#020617] font-semibold text-xl">
//                   {item.name}
//                 </h3>
//                 <p className="mt-2 text-sm text-[#020617]/80 line-clamp-3">
//                   {item.desc}
//                 </p>
//                 <div className="mt-4 flex justify-between items-center">
//                   <span className="font-semibold">{item.price}</span>
//                   <button
//                     onClick={() => navigate("/shop")}
//                     className="text-xs bg-[#020617] text-white px-4 py-2 rounded-full hover:bg-[#b0c59a] hover:text-black transition"
//                   >
//                     View →
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// import { motion, AnimatePresence } from "framer-motion";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const isMobileView = () => window.innerWidth < 768;

// const products = [
//   {
//     id: 1,
//     name: "Instant Kombucha Powder Smart-mix (Original)",
//     price: "₹1,350",
//     tag: "Best for Everyday Balance",
//     desc: "The perfect way to enjoy the gut-loving benefits of kombucha.",
//     image: "src/assets/first.webp",
//   },
//   {
//     id: 2,
//     name: "Instant Kombucha Powder Smart-mix (Mix Berry)",
//     price: "₹1,350",
//     tag: "PM Routine Hero",
//     desc: "Real fruit extracts with probiotics and antioxidants.",
//     image: "src/assets/2nd.webp",
//   },
//   {
//     id: 3,
//     name: "Instant Kombucha Powder Smart-mix (Peach)",
//     price: "₹1,350",
//     tag: "On-the-Go Energy",
//     desc: "Instant peach kombucha with gut-friendly probiotics.",
//     image: "src/assets/3rd.webp",
//   },
//   {
//     id: 4,
//     name: "Instant Kefir Powder Smart Mix (Spice Punch)",
//     price: "₹1,800",
//     tag: "High Potency",
//     desc: "Powerful kefir + whey blend.",
//     image: "src/assets/4th.webp",
//   },
//   {
//     id: 5,
//     name: "Instant Kefir Powder Smart Mix (Spice Punch)",
//     price: "₹1,800",
//     tag: "High Potency",
//     desc: "Powerful kefir + whey blend.",
//     image: "src/assets/4th.webp",
//   },
// ];

// const POSITIONS = [-2, -1, 0, 1, 2];

// export default function ProductsShowcase() {
//   const navigate = useNavigate();
//   const [index, setIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(isMobileView());

// useEffect(() => {
//   const onResize = () => setIsMobile(isMobileView());
//   window.addEventListener("resize", onResize);
//   return () => window.removeEventListener("resize", onResize);
// }, []);

//   // slow autoplay
//   useEffect(() => {
//     const i = setInterval(() => {
//       setIndex((p) => (p + 1) % products.length);
//     }, 4200);
//     return () => clearInterval(i);
//   }, []);

//   return (
//     <section className="bg-[#F8F7F3] py-28 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-6 mb-14">
//         <h2 className="text-4xl font-bold text-[#020617]">
//           Find the blend your <span className="text-[#b0c59a]">gut</span> will love
//         </h2>
//       </div>

//       <div className="relative h-[560px] flex items-center justify-center">
//         {POSITIONS.map((pos) => {
//           const item =
//             products[(index + pos + products.length) % products.length];
//           const isCenter = pos === 0;

//           return (
//             <motion.div
//               key={item.id}
//               layout
//               transition={{
//                 duration: 6.0, // 🔥 smooth glide (THIS IS THE MAGIC)
//                 ease: [0.22, 0.61, 0.36, 1],
//               }}
//               className="absolute"
//               style={{
//                 zIndex: isCenter ? 10 : 5 - Math.abs(pos),
//               }}
//               animate={{
//                 x: pos * 260,
//                 scale: isCenter ? 1 : 0.9,
//                 opacity: Math.abs(pos) > 2 ? 0 : 1,
//               }}
//             >
//               <div
//                 className="
//                   group relative
//                   w-[400px] h-[520px]
//                   rounded-[2.5rem]
//                   overflow-hidden
//                   -ml-[140px] first:ml-0
//                 "
//               >
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="
//                     absolute inset-0 w-full h-full object-cover
//                     transition-transform duration-700
//                     group-hover:scale-[1.06]
//                   "
//                 />

//                 {/* CONTENT */}
//                 <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
//                   <span className="text-xs px-3 py-1 rounded-full bg-white/80">
//                     {item.tag}
//                   </span>
//                   <h3 className="mt-2 font-semibold text-xl">
//                     {item.name}
//                   </h3>
//                   <p className="mt-2 text-sm text-black/70">
//                     {item.desc}
//                   </p>
//                   <div className="mt-4 flex justify-between items-center">
//                     <span className="font-semibold">{item.price}</span>
//                     <button
//                       onClick={() => navigate("/shop")}
//                       className="text-xs bg-black text-white px-4 py-2 rounded-full"
//                     >
//                       View →
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>

//     </section>
//   );
// }

// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const products = [
//   {
//     id: 1,
//     name: "Instant Kombucha Powder Smart-mix (Original)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "Best for Everyday Balance",
//     desc: "The perfect way to enjoy the gut-loving benefits of kombucha without brewing.",
//     image: "src/assets/first.webp",
//   },
//   {
//     id: 2,
//     name: "Instant Kombucha Powder Smart-mix (Mix Berry)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "PM Routine Hero",
//     desc: "Real fruit extracts with probiotics and antioxidants.",
//     image: "src/assets/2nd.webp",
//   },
//   {
//     id: 3,
//     name: "Instant Kombucha Powder Smart-mix (Peach)- 3 Billion CFU",
//     price: "₹1,350",
//     tag: "On-the-Go Energy",
//     desc: "Instant peach kombucha with gut-friendly probiotics.",
//     image: "src/assets/3rd.webp",
//   },
//   {
//     id: 4,
//     name: "Instant Kefir Powder Smart Mix (Spice Punch)",
//     price: "₹1,800",
//     tag: "High Potency",
//     desc: "Powerful kefir + whey blend for digestion.",
//     image: "src/assets/4th.webp",
//   },
//   {
//     id: 5,
//     name: "Instant Kefir Powder Smart Mix (Spice Punch)",
//     price: "₹1,800",
//     tag: "High Potency",
//     desc: "Powerful kefir + whey blend for digestion.",
//     image: "src/assets/4th.webp",
//   },
// ];

// export default function ProductsShowcase() {
//   const navigate = useNavigate();

//   // snap index (target)
//   const [index, setIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);

//   // smooth animated index (float)
//   const [animatedIndex, setAnimatedIndex] = useState(0);

//   const autoplayRef = useRef(null);
//   const dragStart = useRef(null);

//   const total = products.length;
//   const mod = (n) => (n + total) % total;

//   /* ============ SMOOTH GLIDE ENGINE (NO SNAP) ============ */
//   useEffect(() => {
//     let raf;
//     const animate = () => {
//       setAnimatedIndex((prev) => {
//         const diff = index - prev;
//         if (Math.abs(diff) < 0.0005) return index;

//         // 🔥 glide speed (tune if needed)
//         return prev + diff * 0.04;
//       });
//       raf = requestAnimationFrame(animate);
//     };
//     animate();
//     return () => cancelAnimationFrame(raf);
//   }, [index]);

//   /* ============ AUTOPLAY ============ */
//   useEffect(() => {
//     // clear any running autoplay
//     if (autoplayRef.current) {
//       clearInterval(autoplayRef.current);
//     }

//     // start autoplay ONLY if not hovered
//     if (!isHovered) {
//       autoplayRef.current = setInterval(() => {
//         setIndex((i) => i + 1);
//       }, 3000);
//     }

//     return () => {
//       if (autoplayRef.current) {
//         clearInterval(autoplayRef.current);
//       }
//     };
//   }, [isHovered]);

//   const baseIndex = Math.round(animatedIndex);
//   const floatOffset = animatedIndex - baseIndex;

//   return (
//     <section className="bg-[#F8F7F3] py-28 overflow-hidden">
//       {/* Heading */}
//       <div className="max-w-7xl mx-auto px-6 mb-14">
//         <p className="text-sm tracking-[0.25em] uppercase text-[#1E3A3A]/70">
//           Featured Blends
//         </p>
//         <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#020617]">
//           Find the blend your <span className="text-[#b0c59a]">gut</span> will
//           love
//         </h2>
//       </div>

//       {/* Carousel */}
//       <div className="relative h-[500px] flex items-center justify-center">
//         {[-3, -2, -1, 0, 1, 2, 3].map((offset) => {
//           const realOffset = offset - floatOffset;
//           const item = products[mod(baseIndex + offset)];

//           const isCenter = Math.abs(realOffset) < 0.25;
//           const translateY = isCenter ? 0 : 30;
//           const distance = Math.abs(realOffset);
//           const opacity =
//             distance > 3 ? 0 : 1 - Math.max(0, (distance - 2) * 0.8);
//           const scale = isCenter ? 1 : 0.82 - Math.min(distance * 0.03, 0.08);

//           return (
//             <div
//               key={item.id + offset}
//               className="absolute"
//               style={{
//                 transform: `
//           translateX(${realOffset * 300}px)
//           translateY(${translateY}px)
//           scale(${scale})
//         `,
//                 opacity,
//                 zIndex: isCenter ? 30 : 20 - Math.abs(offset),
//                 transition: "opacity 600ms ease, transform 0ms",
//               }}
//             >
//               {/* CARD */}
//               <div
//                 className="relative w-[350px] h-[520px] rounded-[2.5rem] overflow-hidden group"
//                 onMouseEnter={() => setIsHovered(true)}
//                 onMouseLeave={() => setIsHovered(false)}
//               >
//                 {/* IMAGE */}
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="
//                     absolute inset-0 w-full h-full object-cover
//                     transition-transform duration-[1400ms] ease-out
//                     group-hover:scale-[1.08]
//                   "
//                 />

//                 {/* CONTENT */}
//                 <div
//                   className="
//                     absolute bottom-0 left-0 right-0
//                     p-7
//                     translate-y-8 opacity-0
//                     group-hover:translate-y-0
//                     group-hover:opacity-100
//                     transition-all duration-700 ease-out
//                     bg-gradient-to-t from-black/40 to-transparent
//                   "
//                 >
//                   <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/80 text-[#020617] font-medium">
//                     {item.tag}
//                   </span>

//                   <h3 className="mt-2 text-white font-semibold text-xl leading-snug">
//                     {item.name}
//                   </h3>

//                   <p className="mt-2 text-sm text-white/80 line-clamp-3">
//                     {item.desc}
//                   </p>

//                   <div className="mt-4 flex justify-between items-center">
//                     <span className="text-white font-semibold">
//                       {item.price}
//                     </span>
//                     <button
//                       onClick={() => navigate("/shop")}
//                       className="
//                         text-xs
//                         bg-white text-black
//                         px-4 py-2 rounded-full
//                         hover:bg-[#b0c59a]
//                         transition-colors
//                       "
//                     >
//                       View →
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Instant Kombucha Powder Smart-mix (Original)- 3 Billion CFU",
    price: "₹1,350",
    tag: "Best for Everyday Balance",
    desc: "The perfect way to enjoy the gut-loving benefits of kombucha without brewing.",
    image: "src/assets/first.webp",
  },
  {
    id: 2,
    name: "Instant Kombucha Powder Smart-mix (Mix Berry)- 3 Billion CFU",
    price: "₹1,350",
    tag: "PM Routine Hero",
    desc: "Real fruit extracts with probiotics and antioxidants.",
    image: "src/assets/2nd.webp",
  },
  {
    id: 3,
    name: "Instant Kombucha Powder Smart-mix (Peach)- 3 Billion CFU",
    price: "₹1,350",
    tag: "On-the-Go Energy",
    desc: "Instant peach kombucha with gut-friendly probiotics.",
    image: "src/assets/3rd.webp",
  },
  {
    id: 4,
    name: "Instant Kefir Powder Smart Mix (Spice Punch)",
    price: "₹1,800",
    tag: "High Potency",
    desc: "Powerful kefir + whey blend for digestion.",
    image: "src/assets/4th.webp",
  },
  {
    id: 5,
    name: "Instant Kefir Powder Smart Mix (Spice Punch)",
    price: "₹1,800",
    tag: "High Potency",
    desc: "Powerful kefir + whey blend for digestion.",
    image: "src/assets/4th.webp",
  },
];

export default function ProductsShowcase() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [animatedIndex, setAnimatedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const autoplayRef = useRef(null);
  const dragStart = useRef(null);

  const total = products.length;
  const mod = (n) => (n + total) % total;

  useEffect(() => {
    let raf;
    const animate = () => {
      setAnimatedIndex((prev) => {
        const diff = index - prev;
        if (Math.abs(diff) < 0.0005) return index;
        return prev + diff * 0.04;
      });
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, [index]);

  useEffect(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    if (!isHovered) {
      autoplayRef.current = setInterval(() => {
        setIndex((i) => i + 1);
      }, 3000);
    }
    return () => clearInterval(autoplayRef.current);
  }, [isHovered]);

  const baseIndex = Math.round(animatedIndex);
  const floatOffset = animatedIndex - baseIndex;

  return (
    <section className="bg-white py-28 overflow-hidden">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <p className="font-body text-sm tracking-[0.25em] uppercase text-komplyte-primary/70">
          Featured Blends
        </p>
        <h2 className="font-brand mt-3 text-3xl md:text-4xl text-komplyte-primary">
          Find the blend your <span className="text-komplyte-secondary">gut</span> will love
        </h2>
      </div>

      {/* Carousel */}
      <div className="relative h-[500px] flex items-center justify-center">
        {[-3, -2, -1, 0, 1, 2, 3].map((offset) => {
          const realOffset = offset - floatOffset;
          const item = products[mod(baseIndex + offset)];

          const isCenter = Math.abs(realOffset) < 0.25;
          const translateY = isCenter ? 0 : 30;
          const distance = Math.abs(realOffset);
          const opacity = distance > 3 ? 0 : 1 - Math.max(0, (distance - 2) * 0.8);
          const scale = isCenter ? 1 : 0.82 - Math.min(distance * 0.03, 0.08);

          return (
            <div
              key={item.id + offset}
              className="absolute"
              style={{
                transform: `
          translateX(${realOffset * 300}px)
          translateY(${translateY}px)
          scale(${scale})
        `,
                opacity,
                zIndex: isCenter ? 30 : 20 - Math.abs(offset),
                transition: "opacity 600ms ease, transform 0ms",
              }}
            >
              <div
                className="relative w-[350px] h-[520px] rounded-[2.5rem] overflow-hidden group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
                />

                <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out bg-gradient-to-t from-black/40 to-transparent">
                  <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/80 text-komplyte-primary font-medium">
                    {item.tag}
                  </span>

                  <h3 className="mt-2 text-white font-brand text-xl leading-snug">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-white/80 line-clamp-3">
                    {item.desc}
                  </p>

                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-white font-semibold">{item.price}</span>
                    <button
                      onClick={() => navigate("/shop")}
                      className="font-body text-xs uppercase bg-komplyte-primary text-komplyte-secondary px-4 py-2 rounded-full hover:bg-komplyte-secondary hover:text-komplyte-primary transition-colors"
                    >
                      View →
                    </button>
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
