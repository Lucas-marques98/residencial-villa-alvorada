import React from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import { PhoneCall, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const highlights = [
  'Arquitetura Escultórica',
  'Pé-direito Monumental',
  'Fachada em Pedra Vulcânica',
  'Living Integrado',
  'Piscina Infinitum & Spa',
  'Cozinha Gourmet Chef',
  'Paisagismo Tropical',
  'Iluminação Cênica LED',
  'Acabamentos Nobres',
  'Design Atemporal'
];

export const FinalCtaSection: React.FC = () => {
  return (
    <section id="agendar" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15 overflow-hidden text-center flex flex-col items-center">
      <div className="flex flex-col gap-6 sm:gap-8 items-center max-w-4xl mx-auto text-center w-full">
        <ScrollAnimate direction="up" className="flex justify-center w-full">
          <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/50 block font-['DM_Sans'] text-center">
            06. CONVITE EXCLUSIVO CONCIERGE
          </span>
        </ScrollAnimate>

        <ScrollAnimate direction="up" delay={0.1} className="flex justify-center w-full">
          <h2 className="text-lg sm:text-3xl font-extrabold uppercase tracking-tight text-white font-['DM_Sans'] leading-tight max-w-3xl text-center px-2">
            Sua próxima grande conquista merece um atendimento à altura.
          </h2>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 pt-2 w-full items-center">
          <ScrollAnimate direction="left" delay={0.2} className="md:col-span-7 space-y-4 text-xs sm:text-sm font-light leading-relaxed tracking-tight text-white/80 text-center flex flex-col items-center">
            <div className="border border-white/15 p-5 sm:p-7 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-md rounded-2xl text-center space-y-3 sm:space-y-4 shadow-lg hover:border-white/30 transition-all duration-500">
              <p className="text-center font-['DM_Sans'] leading-relaxed">
                Residências com este nível de engenharia e apuro estético são extraordinariamente raras. Cada detalhe foi concebido para entregar conforto absoluto, elegância atemporal e experiências memoráveis.
              </p>
              <p className="text-center font-['DM_Sans'] leading-relaxed">
                Nossa equipe Private Residence Concierge está pronta para realizar uma visita guiada exclusiva, apresentar cada especificação técnica e conduzir todo o processo com total sigilo e discrição.
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate direction="right" delay={0.3} className="md:col-span-5 flex flex-col items-center justify-center gap-3.5 sm:gap-4 w-full">
            <div className="border border-white/15 p-5 sm:p-7 bg-gradient-to-b from-black/65 via-black/45 to-black/75 backdrop-blur-md rounded-2xl text-center space-y-3.5 sm:space-y-4 w-full shadow-lg hover:border-white/40 transition-all duration-500">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                <ShieldCheck className="w-3.5 h-3.5 text-white/80 shrink-0" />
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-white/80 font-['DM_Sans']">
                  Atendimento Private &amp; Confidencial
                </span>
              </div>

              <a
                href="#agendar"
                className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-white to-white/90 text-black px-6 py-3.5 text-center font-bold tracking-[0.25em] sm:tracking-[0.3em] text-[11px] uppercase font-['DM_Sans'] w-full hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer rounded-full"
              >
                <span>Agendar Visita com Concierge</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>

              <a
                href="mailto:contato@villaalvorada.com.br"
                className="group inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white px-6 py-3.5 text-center transition-all duration-300 w-full cursor-pointer bg-white/5 hover:bg-white hover:text-black active:bg-white active:text-black backdrop-blur-md rounded-full hover:scale-[1.02] active:scale-[0.98]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-white/80 group-hover:text-black group-active:text-black transition-all duration-300 shrink-0" />
                <span className="text-[11px] font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-white group-hover:text-black group-active:text-black block text-center font-['DM_Sans'] transition-colors duration-300">
                  Solicitar Dossier Completo
                </span>
              </a>
            </div>
          </ScrollAnimate>
        </div>

        {/* Destaques Rápidos */}
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/15 w-full text-center flex flex-col items-center">
          <ScrollAnimate direction="up" className="flex justify-center w-full">
            <span className="text-[9px] font-bold uppercase tracking-[0.35em] sm:tracking-[0.4em] text-white/45 block mb-3 sm:mb-4 font-['DM_Sans'] text-center">
              RESUMO DE ESPECIFICAÇÕES
            </span>
          </ScrollAnimate>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] sm:tracking-[0.18em] text-white/85 text-center">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="group flex items-center justify-center gap-1.5 sm:gap-2 text-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black active:bg-white active:text-black hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <CheckCircle2 className="w-3 h-3 text-white/70 group-hover:text-black group-active:text-black transition-colors duration-300 shrink-0" />
                <span className="font-['DM_Sans']">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
