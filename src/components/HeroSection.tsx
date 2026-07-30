import React from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import {
  Compass,
  Maximize2,
  Layers,
  Sun,
  Utensils,
  Waves,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const heroDifferentials = [
  {
    id: '01',
    icon: Compass,
    title: 'Arquitetura Escultórica',
    description: 'Linhas puras e fachada revestida em pedra vulcânica e madeira nobre.'
  },
  {
    id: '02',
    icon: Maximize2,
    title: 'Pé-direito Monumental',
    description: 'Ambientes com mais de 7 metros de altura livre e luz natural abundante.'
  },
  {
    id: '03',
    icon: Layers,
    title: 'Living Fluido & Integrado',
    description: 'Estar, jantar e gourmet em conceito aberto contínuo.'
  },
  {
    id: '04',
    icon: Sun,
    title: 'Panoramas Envidraçados',
    description: 'Painéis de vidro minimalistas do piso ao teto integrados à natureza.'
  },
  {
    id: '05',
    icon: Utensils,
    title: 'Cozinha Gourmet Chef',
    description: 'Ilha em quartzito esculpido conectada ao deck privativo.'
  },
  {
    id: '06',
    icon: Waves,
    title: 'Piscina Infinitum & Spa',
    description: 'Oásis particular com prainha e iluminação cênica noturna em LED.'
  }
];

export const HeroSection: React.FC = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-10 pb-10 sm:pb-12 flex flex-col items-center justify-center text-center min-h-[600px] sm:min-h-[650px] overflow-hidden">
      {/* Top Tagline Badge */}
      <ScrollAnimate direction="up" className="w-full mb-4 sm:mb-6 flex justify-center">
        <div className="group inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md hover:bg-white/10 hover:border-white/30 hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 cursor-pointer max-w-[95%] sm:max-w-none">
          <Sparkles className="w-3 h-3 text-white/80 shrink-0 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 animate-pulse" />
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/85 group-hover:text-white font-['DM_Sans'] transition-colors duration-300 truncate sm:whitespace-normal">
            COLEÇÃO PRIVADA • ALTO PADRÃO • MASTERPIECE
          </span>
        </div>
      </ScrollAnimate>

      {/* Main Hero Headline */}
      <div className="w-full max-w-5xl mx-auto space-y-4 sm:space-y-5 flex flex-col items-center mb-8 sm:mb-12 text-center px-2">
        <div className="w-full space-y-1 text-center">
          <ScrollAnimate direction="up" delay={0.05}>
            <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white font-['DM_Sans'] text-center leading-tight">
              A MÁXIMA EXPRESSÃO DO
            </span>
          </ScrollAnimate>

          <ScrollAnimate direction="up" delay={0.15}>
            <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/60 font-['DM_Sans'] text-center leading-tight">
              LUXO CONTEMPORÂNEO
            </span>
          </ScrollAnimate>
        </div>

        <ScrollAnimate direction="up" delay={0.25} className="flex justify-center w-full">
          <p className="text-xs sm:text-sm font-light text-white/80 leading-relaxed tracking-tight max-w-2xl mx-auto text-center font-['DM_Sans']">
            Uma obra-prima da arquitetura autoral. Onde o design minimalista de vanguarda se funde à natureza em um cenário de contemplação, privacidade e sofisticação inigualável.
          </p>
        </ScrollAnimate>

        {/* Responsive CTA Buttons */}
        <ScrollAnimate direction="up" delay={0.35} className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md sm:max-w-none">
          <a
            href="#agendar"
            className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-white/95 to-white text-black px-6 sm:px-7 py-3.5 font-bold tracking-[0.25em] sm:tracking-[0.3em] text-[11px] uppercase font-['DM_Sans'] w-full sm:w-auto hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer rounded-full"
          >
            <span>Agendar Visita Exclusiva</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </a>

          <a
            href="#galeria"
            className="group inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white px-6 py-3.5 font-bold tracking-[0.25em] sm:tracking-[0.3em] text-[11px] uppercase text-white/90 hover:text-black hover:bg-white backdrop-blur-md transition-all duration-300 cursor-pointer rounded-full w-full sm:w-auto hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            <span>Ver Catálogo</span>
          </a>
        </ScrollAnimate>
      </div>

      {/* 6 Hero Differential Cards with Mobile Responsiveness & Touch Support */}
      <div className="w-full max-w-5xl mx-auto pt-6 sm:pt-8 border-t border-white/15 relative">
        <ScrollAnimate direction="up" className="text-center mb-4 sm:mb-6 flex justify-center">
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.35em] text-white/45 block font-['DM_Sans'] text-center">
            DESTAQUES &amp; ELEMENTOS ARQUITETÔNICOS
          </span>
        </ScrollAnimate>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 text-center w-full">
          {heroDifferentials.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollAnimate
                key={item.id}
                direction="up"
                delay={0.05 * index}
                className="w-full"
              >
                <div className="group relative border border-white/15 hover:border-white p-4 sm:p-5 bg-gradient-to-b from-black/60 via-black/40 to-black/70 hover:bg-white active:bg-white active:text-black backdrop-blur-md rounded-2xl transition-all duration-300 text-center flex flex-col items-center justify-center shadow-lg hover:-translate-y-1 hover:scale-[1.02] active:scale-95 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] cursor-pointer h-full">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center mb-2.5 group-hover:bg-black group-hover:text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-sm">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-[8px] sm:text-[9px] font-extrabold tracking-[0.2em] sm:tracking-[0.25em] text-white/40 group-hover:text-black/50 group-active:text-black/50 block mb-1 font-['DM_Sans'] transition-colors duration-300">
                    ATRIBUTO {item.id}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-tight text-white group-hover:text-black group-active:text-black mb-1 font-['DM_Sans'] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-light text-white/70 group-hover:text-black/80 group-active:text-black/80 leading-relaxed font-['DM_Sans'] transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </ScrollAnimate>
            );
          })}
        </div>
      </div>
    </section>
  );
};
