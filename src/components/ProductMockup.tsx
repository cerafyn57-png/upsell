import React from 'react';

export function ProductMockup() {
  return (
    <div className="relative w-full max-w-[420px] mx-auto my-6 rounded-2xl overflow-hidden bg-gradient-to-b from-[#14120E] via-[#0E0C09] to-[#080705] border border-[#2F2718] p-5 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-44 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#E5A93C]/25 via-[#9E6C18]/10 to-transparent blur-2xl pointer-events-none" />
      
      {/* SVG particles / rays */}
      <div className="relative h-[230px] sm:h-[260px] flex items-center justify-center">
        
        {/* Golden glow & ray effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(229,169,60,0.18)_0%,_transparent_70%)] pointer-events-none" />
        
        {/* Podium Base */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64 sm:w-72 h-8 bg-gradient-to-r from-[#181818] via-[#2A2620] to-[#181818] rounded-[100%] border-t border-[#D4AF37]/40 shadow-[0_10px_20px_rgba(0,0,0,0.9)] flex items-center justify-center">
          <div className="w-56 h-3 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent rounded-[100%] blur-[2px]" />
        </div>

        {/* 3D Book Graphic */}
        <div className="relative z-10 -ml-8 -rotate-[4deg] transform hover:scale-105 transition-transform duration-300">
          <div className="w-[145px] sm:w-[165px] h-[190px] sm:h-[210px] bg-gradient-to-br from-[#1E1C1A] via-[#11100F] to-[#0A0A0A] rounded-r-xl rounded-l-sm border-r-2 border-b-2 border-[#D4AF37]/50 shadow-[10px_15px_30px_rgba(0,0,0,0.95)] p-3 flex flex-col justify-between overflow-hidden relative">
            {/* Book spine lighting */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-white/10 to-transparent" />
            <div className="absolute left-2.5 top-0 bottom-0 w-[1px] bg-black/50" />
            
            {/* Gold foil decorative dynamic curves */}
            <svg className="absolute inset-0 w-full h-full opacity-90" viewBox="0 0 100 130" fill="none">
              <path d="M0 130 C40 100 20 50 100 15" stroke="url(#goldGradient1)" strokeWidth="4" />
              <path d="M0 115 C50 90 40 40 100 5" stroke="url(#goldGradient2)" strokeWidth="2.5" opacity="0.8" />
              <path d="M0 130 C60 110 50 30 100 0" stroke="url(#goldGradient1)" strokeWidth="1.5" opacity="0.6" />
              <defs>
                <linearGradient id="goldGradient1" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8A631B" />
                  <stop offset="50%" stopColor="#F9E29D" />
                  <stop offset="100%" stopColor="#D49E34" />
                </linearGradient>
                <linearGradient id="goldGradient2" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D49E34" />
                  <stop offset="50%" stopColor="#FFF2BD" />
                  <stop offset="100%" stopColor="#8A631B" />
                </linearGradient>
              </defs>
            </svg>

            {/* Book Header */}
            <div className="relative z-10 pl-2">
              <span className="text-[7px] sm:text-[8px] font-extrabold uppercase tracking-widest text-[#E5A93C]">
                Kit Oficial
              </span>
              <p className="text-[10px] sm:text-[11px] font-black text-white leading-tight mt-0.5">
                VENDEDORA<br />
                <span className="text-[#F3CA68]">PROFISSIONAL</span>
              </p>
            </div>

            {/* Book Bottom */}
            <div className="relative z-10 pl-2">
              <div className="h-[1.5px] w-8 bg-[#E5A93C] mb-1"></div>
              <span className="text-[6px] sm:text-[7px] text-gray-400 font-medium">
                Scripts & Bônus
              </span>
            </div>
          </div>
        </div>

        {/* 3D Gold Smartphone Graphic */}
        <div className="relative z-20 -mr-6 mt-4 rotate-[6deg] transform hover:scale-105 transition-transform duration-300">
          <div className="w-[78px] sm:w-[90px] h-[155px] sm:h-[175px] bg-[#0A0A0A] rounded-[20px] p-[2.5px] border-[2.5px] border-[#E5A93C] shadow-[0_12px_25px_rgba(0,0,0,0.9)] relative overflow-hidden">
            {/* Screen content */}
            <div className="w-full h-full bg-gradient-to-b from-[#181512] to-[#080706] rounded-[15px] p-1.5 flex flex-col justify-between relative overflow-hidden">
              {/* Dynamic gold screen curves */}
              <svg className="absolute inset-0 w-full h-full opacity-85" viewBox="0 0 70 140" fill="none">
                <path d="M0 140 Q35 80 70 20" stroke="url(#goldGradientPhone)" strokeWidth="4" />
                <path d="M0 120 Q40 60 70 5" stroke="url(#goldGradientPhone)" strokeWidth="2" opacity="0.7" />
                <defs>
                  <linearGradient id="goldGradientPhone" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9C7221" />
                    <stop offset="50%" stopColor="#FFF2BD" />
                    <stop offset="100%" stopColor="#D49E34" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Speaker Notch */}
              <div className="w-6 h-1.5 bg-black rounded-full mx-auto relative z-10 mt-0.5" />
              
              {/* Mini Phone Content */}
              <div className="relative z-10 text-center my-auto">
                <div className="w-6 h-6 rounded-full bg-[#E5A93C]/20 border border-[#E5A93C] mx-auto flex items-center justify-center mb-1">
                  <span className="text-[9px]">💬</span>
                </div>
                <p className="text-[6px] sm:text-[7px] font-black text-white">SCRIPTS</p>
                <p className="text-[5px] text-[#E5A93C] font-bold">WHATSAPP</p>
              </div>

              {/* Bottom bar */}
              <div className="w-8 h-1 bg-[#E5A93C]/60 rounded-full mx-auto relative z-10" />
            </div>
          </div>
        </div>

      </div>

      <p className="text-center text-[11px] font-semibold text-[#D4AF37] mt-1 tracking-wider uppercase">
        Acesso Imediato • Formato Digital
      </p>
    </div>
  );
}
