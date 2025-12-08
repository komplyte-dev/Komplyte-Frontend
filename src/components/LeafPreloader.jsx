import React from "react";

const LeafPreloader = ({ isHiding }) => {
  return (
    <div
      className={`
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-[#0b1720]
        bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950
        transition-opacity duration-700
        ${isHiding ? "loader-fade-out" : ""}
      `}
    >
      {/* Glassmorphism card */}
      <div
        className="
          relative w-40 h-40 sm:w-52 sm:h-52
          rounded-3xl sm:rounded-[2.2rem]
          bg-white/8 border border-white/15
          shadow-[0_25px_80px_rgba(0,0,0,0.65)]
          backdrop-blur-xl overflow-hidden
          flex items-center justify-center
        "
      >
        {/* Liquid blobs - rainbowish gel effect */}
        <div
          className="
            absolute -left-6 -top-8 w-28 h-28 sm:w-32 sm:h-32
            bg-gradient-to-br from-emerald-400 via-lime-300 to-amber-300
            opacity-70 blur-xl liquid-blob
            mix-blend-screen
          "
        />
        <div
          className="
            absolute -right-4 bottom-[-10px] w-28 h-28 sm:w-32 sm:h-32
            bg-gradient-to-br from-cyan-400 via-sky-300 to-violet-400
            opacity-70 blur-xl liquid-blob
            mix-blend-screen
          "
          style={{ animationDelay: "0.8s" }}
        />

        {/* Inner subtle glow layer */}
        <div className="absolute inset-0 bg-emerald-50/5 mix-blend-soft-light" />

        {/* Leaf icon (always visible, above blobs) */}
        <div className="relative z-10 leaf-floating">
          <div
            className="
              w-16 h-16 sm:w-20 sm:h-20
              rounded-full
              bg-slate-900/80
              border border-emerald-300/40
              shadow-[0_18px_45px_rgba(16,185,129,0.65)]
              flex items-center justify-center
            "
          >
            {/* Simple SVG leaf */}
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 text-emerald-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                d="M10 34C10 20 22 10 38 10C38 26 28 38 14 38"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 22C20 24 22 26 24 28"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Brand text / loading */}
        <div className="absolute bottom-3 inset-x-0 text-center text-[0.7rem] sm:text-xs tracking-[0.22em] uppercase text-emerald-100/80">
          <span className="inline-block">Komplyte is blending…</span>
        </div>
      </div>
    </div>
  );
};

export default LeafPreloader;
