import React, { useState } from 'react';

export default function Logo() {
  const [logoError, setLogoError] = useState(false);

  return (
    <div id="app-logo" className="flex items-center gap-2.5 group cursor-pointer focus:outline-none">
      {/* Premium Monogram / Custom Image Logo Box */}
      <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-slate-950 border border-emerald-500/30 overflow-hidden shadow-md group-hover:border-emerald-400 transition-all duration-300">
        
        {!logoError ? (
          <img
            src="/images/logo.jpg"
            alt="Tamanda Logo"
            onError={() => setLogoError(true)}
            className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        ) : (
          <>
            {/* Sleek radial golden/emerald glow gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950 via-slate-900 to-amber-950/40 opacity-80 group-hover:scale-110 transition-transform duration-700 ease-out" />
            
            {/* Typographic 'TA' Monogram Emblem (Gold text + elegant serif spacing) */}
            <div className="relative z-10 flex items-center justify-center font-heading font-extrabold text-sm tracking-tighter leading-none select-none">
              <span className="text-amber-400 group-hover:text-amber-300 group-hover:-translate-x-0.5 transition-transform duration-300 ease-out">T</span>
              <span className="text-white group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-transform duration-300 ease-out">A</span>
            </div>
            
            {/* Subtle geometric line patterns representing real estate / architecture structure */}
            <div className="absolute inset-x-2 bottom-2 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
            <div className="absolute inset-y-2 left-2 w-px bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent" />
            
            {/* Thin elegant border frame */}
            <div className="absolute inset-1 rounded-lg border border-slate-800/80 pointer-events-none" />
          </>
        )}
      </div>
      
      {/* Brand Text Elements */}
      <div className="flex flex-col select-none">
        <h2 className="font-heading font-extrabold text-base tracking-widest text-slate-950 leading-none group-hover:text-emerald-600 transition-colors duration-300">
          TAMANDA
        </h2>
        <span className="font-sans font-extrabold text-[9px] tracking-widest text-amber-500 uppercase leading-none mt-1">
          LUXURY SUITES
        </span>
      </div>
    </div>
  );
}


