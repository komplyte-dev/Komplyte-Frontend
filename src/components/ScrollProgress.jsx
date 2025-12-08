import React, { useEffect, useState } from "react";

const ScrollIndicator = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const totalHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    setScrollProgress(progress);
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <div className="fixed right-6 top-24 bottom-10 z-40   flex-col items-center pointer-events-none">
      {/* SCROLL label */}

      {/* BAR WRAPPER */}
      <div className="relative h-full w-[6px] rounded-full bg-white/40 shadow-inner overflow-visible">
        {/* RAINBOW / LIQUID FILL */}
        <div
          style={{ height: `${scrollProgress}%` }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[8px] rounded-full 
                     bg-[length:100%_200%] animate-scrollLiquid
                     bg-gradient-to-t from-emerald-400 via-sky-400 via-violet-400 to-pink-400
                     blur-[0.5px] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
        />

        {/* LEAF ICON – ALWAYS ABOVE BAR */}
        <div
          style={{ bottom: `calc(${scrollProgress}% - 14px)` }}
          className="absolute left-1/2 -translate-x-1/2 z-50"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full 
                          bg-white/90 shadow-[0_8px_20px_rgba(0,0,0,0.25)] 
                          ring-2 ring-emerald-300">
            <img
              src="src\assets\leaf.png"       // 👈 apna leaf ka path yahan daal dena
              alt="scroll leaf"
              className="w-10 h-10 object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollIndicator;
