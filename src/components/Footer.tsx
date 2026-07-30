import React from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import { Gem, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-t border-white/15 mt-10 sm:mt-12 flex flex-col items-center justify-center text-center text-xs font-light text-white/60 gap-5 sm:gap-6 font-['DM_Sans'] overflow-hidden relative z-10">
      <ScrollAnimate direction="up" className="flex justify-center w-full">
        <div className="flex flex-col items-center text-center gap-2 group cursor-pointer">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center mb-1 group-hover:bg-white group-hover:text-black group-hover:scale-110 transition-all duration-500">
            <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/80 group-hover:text-black transition-colors duration-500" />
          </div>
          <span className="font-extrabold text-white uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[11px] sm:text-xs text-center">
            RESIDÊNCIA VILLA ALVORADA
          </span>
          <div className="inline-flex items-center gap-2 text-[9px] sm:text-[10px] text-white/70 uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 bg-white/5">
            <ShieldCheck className="w-3 h-3 text-white/80 shrink-0" />
            <span>Atendimento exclusivo e sigilo absoluto</span>
          </div>
        </div>
      </ScrollAnimate>

      <ScrollAnimate direction="up" delay={0.1} className="flex justify-center w-full">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[9px] sm:text-[10px] text-white/60 text-center border-t border-white/10 pt-4 sm:pt-5 w-full max-w-2xl px-2">
          <span className="hover:text-white transition-colors cursor-pointer">Confidencialidade</span>
          <span>•</span>
          <span className="hover:text-white transition-colors cursor-pointer">Termos Privados</span>
          <span>•</span>
          <span>© {new Date().getFullYear()} RESIDÊNCIA VILLA ALVORADA</span>
        </div>
      </ScrollAnimate>
    </footer>
  );
};
