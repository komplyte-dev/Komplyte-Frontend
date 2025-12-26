// import React, { useState } from "react";

// const faqs = [
//   {
//     question: "What is Kombucha powder and Whey Kefir powder?",
//     bullets: [
//       {
//         text:
//           "Kombucha powder is a dehydrated and powdered form of kombucha, a fermented tea drink.",
//       },
//       {
//         text:
//           "Whey Kefir powder is a dehydrated and powdered form of fermented whey drink. It's made by fermenting mineral-rich whey drink with kefir grains.",
//       },
//       {
//         text:
//           "The dehydrating and powdering technology preserves bioactive nutrients, prebiotics and probiotics, ensuring maximum potency.",
//         emphasis: true,
//       },
//     ],
//   },
//   {
//     question: "What are the benefits of Kombucha powder?",
//     bullets: [
//       { text: "Support gut diversity and maintain harmony." },
//       {
//         text:
//           "Offer bioactive compounds with anti-inflammatory benefits.",
//       },
//       { text: "Tea polyphenols help combat stress." },
//     ],
//   },
//   {
//     question: "What are the benefits of Whey Kefir powder?",
//     bullets: [
//       {
//         text:
//           "Contains endurance electrolytes: supports hydration and energy during physical activity.",
//       },
//       {
//         text:
//           "Calms digestive system: promotes healthy digestion and helps alleviate bloating.",
//       },
//       {
//         text:
//           "Increases antioxidant defense: helps protect cells from damage caused by free radicals.",
//       },
//       {
//         text:
//           "Beneficial probiotics: supports gut diversity, boosts immune function and overall well-being.",
//       },
//     ],
//   },
//   {
//     question: "Who are the likely users?",
//     bullets: [
//       {
//         label: "Health-conscious individuals",
//         text:
//           "Those looking for a probiotic-rich, low-sugar beverage.",
//       },
//       {
//         label: "Fitness enthusiasts",
//         text:
//           "Individuals seeking a refreshing, fizzy drink post-workout.",
//       },
//       {
//         label: "People with digestive issues",
//         text:
//           "Those who benefit from probiotics and gut-friendly ingredients.",
//       },
//     ],
//   },
//   {
//     question: "How do I store KOMPLYTE?",
//     bullets: [
//       {
//         text:
//           "Store in a cool, dry place away from direct sunlight, moisture and heat.",
//       },
//     ],
//   },
//   {
//     question:
//       "What precautions should be taken when consuming KOMPLYTE Instant Smart-Mix?",
//     bullets: [
//       {
//         text:
//           "It’s recommended to consult a healthcare professional if you:",
//         emphasis: true,
//       },
//       { text: "Have a weakened immune system." },
//       { text: "Are pregnant or breastfeeding." },
//       { text: "Have underlying health conditions." },
//       { text: "Take medications." },
//       {
//         text: "Also consider age and sensitivity.",
//         emphasis: true,
//       },
//       {
//         label: "Children",
//         text:
//           "Consult a pediatrician or healthcare professional before giving to children.",
//       },
//       {
//         text:
//           "Always follow the recommended serving size and instructions.",
//       },
//     ],
//   },
// ];

// const HomeFAQ = () => {
//   const [openIndex, setOpenIndex] = useState(0); // first open by default

//   const toggle = (index) => {
//     setOpenIndex((prev) => (prev === index ? null : index));
//   };

//   return (
//     <section
//       id="faq"
//       className="relative bg-[#F8F7F3] py-16 sm:py-20"
//     >
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading */}
//         <div className="mb-10 sm:mb-12 text-center">
//           <p className="text-xs font-semibold tracking-[0.25em] text-[#85552C] uppercase">
//             FAQ
//           </p>
//           <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
//             Frequently Asked Questions
//           </h2>
//           <p className="mt-2 text-sm sm:text-base text-slate-600">
//             Everything you need to know about KOMPLYTE Instant
//             Smart-Mix.
//           </p>
//         </div>

//         {/* Connector line + list */}
//         <div className="relative before:content-[''] before:absolute before:left-4 before:top-4 before:bottom-4 before:border-l before:border-dotted before:border-emerald-300">
//           <ul className="space-y-6">
//             {faqs.map((item, index) => (
//               <FaqItem
//                 key={item.question}
//                 index={index}
//                 item={item}
//                 isOpen={openIndex === index}
//                 toggle={toggle}
//               />
//             ))}
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// };

// const FaqItem = ({ item, index, isOpen, toggle }) => {
//   return (
//     <li className="relative pl-10">
//       {/* node on dotted connector */}
//       <span
//         className={`absolute left-[0.55rem] top-3 h-4 w-4 rounded-full border border-emerald-400 bg-[#E9F7EC] shadow-sm transition-colors duration-300 ${
//           isOpen
//             ? "bg-emerald-500 border-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.25)]"
//             : ""
//         }`}
//       />

//       {/* Question button */}
//       <button
//         onClick={() => toggle(index)}
//         className="w-full text-left"
//       >
//         <div className="flex items-center justify-between gap-4">
//           <h3
//             className="
//               relative group text-lg sm:text-xl font-semibold text-slate-900
//               after:content-[''] after:absolute after:left-0 after:-bottom-1 
//               after:h-[2px] after:bg-emerald-600 after:w-0 
//               group-hover:after:w-full after:transition-all after:duration-500
//             "
//           >
//             {item.question}
//           </h3>

//           {/* + icon -> rotate to x */}
//           <span
//             className={`shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full border border-emerald-300 bg-white text-xs font-bold text-emerald-700 transition-transform duration-300 ${
//               isOpen ? "rotate-45" : ""
//             }`}
//           >
//             +
//           </span>
//         </div>
//       </button>

//       {/* Answer */}
//       <div
//         className={`
//           overflow-hidden transition-[max-height,opacity] duration-500 ease-out
//           ${isOpen ? "max-h-[700px] opacity-100 mt-3" : "max-h-0 opacity-0"}
//         `}
//       >
//         <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
//           {item.bullets.map((bullet, i) => (
//             <li
//               key={i}
//               className={`
//                 transition-all duration-500 
//                 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"}
//               `}
//               style={{ transitionDelay: `${i * 70}ms` }} // stagger reveal
//             >
//               {bullet.label ? (
//                 <>
//                   <span className="font-semibold">
//                     {bullet.label}:
//                   </span>{" "}
//                   {bullet.text}
//                 </>
//               ) : bullet.emphasis ? (
//                 <span className="font-semibold">{bullet.text}</span>
//               ) : (
//                 bullet.text
//               )}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </li>
//   );
// };

// export default HomeFAQ;


import React, { useState } from "react";

const faqs = [
  {
    question: "What is Kombucha powder and Whey Kefir powder?",
    bullets: [
      { text: "Kombucha powder is a dehydrated and powdered form of kombucha, a fermented tea drink." },
      { text: "Whey Kefir powder is a dehydrated fermented whey drink made using kefir grains." },
      { text: "Technology preserves prebiotics + probiotics for maximum potency.", emphasis: true },
    ],
  },
  {
    question: "What are the benefits of Kombucha powder?",
    bullets: [
      { text: "Supports a diverse microbiome and gut harmony." },
      { text: "Anti-inflammatory bioactive compounds." },
      { text: "Tea polyphenols help combat stress." },
    ],
  },
  {
    question: "What are the benefits of Whey Kefir powder?",
    bullets: [
      { text: "Supports hydration & energy with electrolytes." },
      { text: "Calms the digestive system & reduces bloating." },
      { text: "Boosts antioxidant defenses against free radicals." },
      { text: "Probiotics support immunity & overall wellness." },
    ],
  },
  {
    question: "Who are the likely users?",
    bullets: [
      { label: "Health-conscious individuals", text: "Looking for low-sugar probiotic beverages." },
      { label: "Fitness enthusiasts", text: "Refreshing fizzy drink post-workout." },
      { label: "People with digestive issues", text: "Benefit from gut-friendly ingredients." },
    ],
  },
  {
    question: "How do I store KOMPLYTE?",
    bullets: [{ text: "Store in a cool, dry place away from heat, sunlight & moisture." }],
  },
  {
    question: "What precautions should be taken?",
    bullets: [
      { text: "Consult a professional if you:", emphasis: true },
      { text: "Are pregnant or breastfeeding." },
      { text: "Have immune system issues or underlying conditions." },
      { text: "Take medications." },
      { text: "Also consider age & sensitivity.", emphasis: true },
      { label: "Children", text: "Consult a pediatrician before consumption." },
      { text: "Always follow the recommended usage guidelines." },
    ],
  },
];

const HomeFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative bg-white py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="mb-10 sm:mb-12 text-center">
          <p className="font-body text-[11px] tracking-[0.25em] uppercase text-komplyte-primary/70">
            FAQ
          </p>
          <h2 className="font-brand mt-3 text-3xl sm:text-4xl text-komplyte-primary">
            Frequently Asked Questions
          </h2>
          <p className="font-body mt-2 text-xs sm:text-sm text-komplyte-primary/60">
            Everything you need to know about KOMPLYTE.
          </p>
        </div>

        {/* Timeline line + FAQ List */}
        <div className="relative before:content-[''] before:absolute before:left-4 before:top-4 before:bottom-4 before:border-l before:border-komplyte-secondary">
          <ul className="space-y-6">
            {faqs.map((item, index) => (
              <FaqItem
                key={index}
                index={index}
                item={item}
                isOpen={openIndex === index}
                toggle={toggle}
              />
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

const FaqItem = ({ item, index, isOpen, toggle }) => {
  return (
    <li className="relative pl-10">
      
      {/* Node */}
      <span
        className={`absolute left-[0.55rem] top-3 h-4 w-4 rounded-full border border-komplyte-primary bg-komplyte-tertiary shadow-sm transition-colors duration-300 ${
          isOpen
            ? "bg-komplyte-primary border-komplyte-primary shadow-[0_0_0_4px_rgba(60,47,39,0.22)]"
            : ""
        }`}
      />

      {/* Question Button */}
      <button onClick={() => toggle(index)} className="w-full text-left">
        <div className="flex items-center justify-between gap-4">
          <h3
            className="
              font-brand text-lg sm:text-xl text-komplyte-primary
              relative group
              after:content-[''] after:absolute after:left-0 after:-bottom-1 
              after:h-[2px] after:bg-komplyte-secondary after:w-0 
              group-hover:after:w-full after:transition-all after:duration-500
            "
          >
            {item.question}
          </h3>

          {/* Plus to X */}
          <span
            className={`
              shrink-0 inline-flex h-7 w-7 items-center justify-center
              rounded-full border border-komplyte-secondary 
              bg-white text-xs font-bold text-komplyte-primary
              transition-transform duration-300
              ${isOpen ? "rotate-45" : ""}
            `}
          >
            +
          </span>
        </div>
      </button>

      {/* Answers */}
      <div
        className={`
          overflow-hidden transition-[max-height,opacity] duration-500 ease-out
          ${isOpen ? "max-h-[800px] opacity-100 mt-3" : "max-h-0 opacity-0"}
        `}
      >
        <ul className="font-body list-disc pl-5 space-y-2 text-sm sm:text-base text-komplyte-primary/85">
          {item.bullets.map((b, i) => (
            <li
              key={i}
              className={`
                transition-all duration-500
                ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"}
              `}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              {b.label ? (
                <>
                  <span className="font-semibold text-komplyte-primary">{b.label}: </span>
                  {b.text}
                </>
              ) : b.emphasis ? (
                <span className="font-semibold text-komplyte-primary">{b.text}</span>
              ) : (
                b.text
              )}
            </li>
          ))}
        </ul>
      </div>

    </li>
  );
};

export default HomeFAQ;
