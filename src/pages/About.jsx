import { useState } from "react";

const buddies = [
  {
    name: "Lactobacillus Lactis Cremoris",
    desc: "Modulates gut microbiome, protects intestinal cells, combats inflammation, supports butyrate production."
  },
  {
    name: "Lactobacillus Brevis Kefiri",
    desc: "Restores healthy gut bacteria, relieves constipation, abdominal discomfort, improves skin hydration."
  },
  {
    name: "Lactobacillus Acidophilus",
    desc: "Aids cholesterol reduction, treats vaginal infections, enhances nutrient absorption."
  },
  {
    name: "Streptococcus Thermophilus",
    desc: "Boosts immune function, produces antioxidants, improves lactose digestion."
  },
  {
    name: "Lactobacillus Plantarum",
    desc: "Restores gut barrier integrity, supports liver health, improves lipid metabolism."
  },
  {
    name: "Saccharomyces Boulardii",
    desc: "Reduces IBS & diarrhea symptoms, fights pathogens, promotes beneficial bacteria."
  },
];

export default function About() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2]">

      {/* MICROBE BACKGROUND */}
      <div
        className="absolute inset-0 bg-center bg-cover opacity-[0.08] blur-sm"
        style={{ backgroundImage: "url('src/assets/about-microbes-main.png')" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 space-y-28">

        {/* ===== ABOUT KOMPLYTE ===== */}
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-semibold text-[#0f172a]">
            About KOMPLYTE
          </h1>

          <p className="mt-6 text-lg text-[#334155] leading-relaxed">
            KOMPLYTE is a microbiome-conscious brand built on balance, science,
            and mindful nourishment.
          </p>

          <p className="mt-4 text-[#475569] leading-relaxed">
            By acknowledging the importance of microbes, KOMPLYTE takes a
            conscious approach to health — recognising that our well-being is
            deeply connected to the microbial world within us.
          </p>
        </div>

        {/* ===== CORE PHILOSOPHY ===== */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Microbes are Essential",
              text: "For a healthy gut, immune system, and overall well-being."
            },
            {
              title: "Balance is Key",
              text: "A balanced microbiome helps prevent disease and build resilience."
            },
            {
              title: "Nourish to Thrive",
              text: "Right nutrients & environment allow beneficial microbes to flourish."
            }
          ].map((item, i) => (
            <div
              key={i}
              className="backdrop-blur-xl bg-white/40 border border-white/60
                         rounded-3xl p-8 shadow-xl
                         transition-all duration-500 hover:-translate-y-2
                         hover:shadow-2xl"
            >
              <h3 className="text-xl font-semibold text-[#0f172a]">
                {item.title}
              </h3>
              <p className="mt-3 text-[#475569]">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* ===== KOMPLYTE BUDDIES ===== */}
        <div>
          <h2 className="text-4xl font-semibold text-[#0f172a] mb-10">
            Know your KOMPLYTE Buddies
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {buddies.map((b, i) => (
              <div
                key={i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className={`
                  relative cursor-pointer
                  backdrop-blur-xl bg-white/50
                  border border-white/60 rounded-2xl p-6
                  transition-all duration-500
                  ${active === i ? "scale-[1.03] shadow-2xl" : "shadow-lg"}
                `}
              >
                <h4 className="font-semibold text-[#020617]">
                  {b.name}
                </h4>

                <p
                  className={`
                    mt-3 text-sm text-[#475569]
                    transition-all duration-500
                    ${active === i ? "opacity-100 max-h-40" : "opacity-0 max-h-0"}
                    overflow-hidden
                  `}
                >
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
