import React from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import { Award, ShieldCheck, Home, Gem } from 'lucide-react';

const stats = [
  { icon: Home, value: '1.200 m²', label: 'Área Privativa' },
  { icon: Gem, value: '5 Suítes', label: 'Master com Closet' },
  { icon: ShieldCheck, value: '6 Vagas', label: 'Garagem Coberta' },
  { icon: Award, value: '100% Automação', label: 'Climatização & Luz' }
];

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15 overflow-hidden text-center flex flex-col items-center">
      <div className="flex flex-col gap-6 sm:gap-8 items-center max-w-4xl mx-auto text-center">
        <ScrollAnimate direction="up" className="flex justify-center w-full">
          <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/50 block text-center font-['DM_Sans']">
            02. O MANIFESTO ARCHITECTURAL
          </span>
        </ScrollAnimate>

        <ScrollAnimate direction="up" delay={0.1} className="flex justify-center w-full">
          <h2 className="text-lg sm:text-3xl font-extrabold uppercase tracking-tight text-white font-['DM_Sans'] leading-tight max-w-3xl text-center px-2">
            Um projeto que transforma arquitetura em pura experiência sensorial.
          </h2>
        </ScrollAnimate>

        {/* Stats Grid - 2x2 on Mobile, 4x1 on Desktop */}
        <ScrollAnimate direction="up" delay={0.15} className="w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-1 pb-1 w-full">
            {stats.map((st, i) => {
              const Icon = st.icon;
              return (
                <div
                  key={i}
                  className="group border border-white/15 hover:border-white p-3.5 sm:p-4 rounded-2xl bg-gradient-to-b from-black/60 via-black/40 to-black/70 hover:bg-white active:bg-white backdrop-blur-md text-center flex flex-col items-center justify-center hover:scale-105 active:scale-95 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all duration-300 cursor-pointer shadow-md"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70 group-hover:text-black group-active:text-black group-hover:rotate-12 group-hover:scale-110 mb-1 sm:mb-1.5 transition-all duration-300" />
                  <span className="text-sm sm:text-lg font-black uppercase tracking-tight text-white group-hover:text-black group-active:text-black font-['DM_Sans'] block transition-colors duration-300">
                    {st.value}
                  </span>
                  <span className="text-[8px] sm:text-[10px] text-white/60 group-hover:text-black/80 group-active:text-black/80 font-medium uppercase tracking-wider font-['DM_Sans'] mt-0.5 transition-colors duration-300">
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollAnimate>

        {/* Text Content in Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2 text-xs sm:text-sm font-light leading-relaxed tracking-tight text-white/80 text-center w-full">
          <ScrollAnimate direction="left" delay={0.2} className="w-full">
            <div className="group border border-white/15 hover:border-white/40 p-5 sm:p-7 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-md rounded-2xl text-center space-y-3 sm:space-y-4 flex flex-col items-center justify-center h-full hover:scale-[1.02] active:scale-98 hover:shadow-[0_10px_35px_rgba(255,255,255,0.08)] transition-all duration-500 shadow-lg cursor-pointer">
              <p className="text-center font-['DM_Sans'] leading-relaxed group-hover:text-white transition-colors duration-300">
                Desde o primeiro vislumbre, a imponência da fachada revela a essência singular desta residência. O pé-direito duplo monumental, os revestimentos em pedra vulcânica natural, painéis de madeira nobre e grandes superfícies envidraçadas criam uma composição moderna, elegante e atemporal.
              </p>
              <p className="text-center font-['DM_Sans'] leading-relaxed group-hover:text-white transition-colors duration-300">
                Cada ambiente foi meticulosamente concebido para proporcionar amplitude visual, iluminação natural e uma conexão orgânica permanente com o jardim e o espelho d'água privativo.
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate direction="right" delay={0.3} className="w-full">
            <div className="group border border-white/15 hover:border-white/40 p-5 sm:p-7 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-md rounded-2xl text-center space-y-3 sm:space-y-4 flex flex-col items-center justify-between h-full hover:scale-[1.02] active:scale-98 hover:shadow-[0_10px_35px_rgba(255,255,255,0.08)] transition-all duration-500 shadow-lg cursor-pointer">
              <p className="text-center font-['DM_Sans'] leading-relaxed group-hover:text-white transition-colors duration-300">
                A iluminação arquitetônica de última geração valoriza as volumetrias do projeto durante a noite, enquanto o projeto de paisagismo tropical proporciona privacidade total e uma atmosfera digna de um resort particular 5 estrelas.
              </p>
              <div className="pt-3 border-t border-white/15 text-center w-full">
                <p className="text-xs sm:text-sm font-semibold tracking-tight text-white group-hover:tracking-wider uppercase font-['DM_Sans'] transition-all duration-300">
                  "Mais do que uma casa, uma afirmação de conquista e lifestyle de exceção."
                </p>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
};
