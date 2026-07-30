import React from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import { MapPin, ShieldCheck, Clock, TrendingUp } from 'lucide-react';

const locationHighlights = [
  { icon: MapPin, text: 'Condomínio Fechado de Altíssimo Padrão' },
  { icon: ShieldCheck, text: 'Segurança 24h com Guarita Blindada' },
  { icon: Clock, text: 'A 5 Minutos de Gastronomia & Serviços' },
  { icon: TrendingUp, text: 'Região com Altíssimo Potencial de Valorização' }
];

export const LocationSection: React.FC = () => {
  return (
    <section id="localizacao" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15 overflow-hidden text-center flex flex-col items-center">
      <div className="flex flex-col gap-6 sm:gap-8 items-center max-w-4xl mx-auto text-center">
        <ScrollAnimate direction="up" className="flex justify-center w-full">
          <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/50 block font-['DM_Sans'] text-center">
            05. LOCALIZAÇÃO E NOBREZA
          </span>
        </ScrollAnimate>

        <ScrollAnimate direction="up" delay={0.1} className="flex justify-center w-full">
          <h2 className="text-lg sm:text-3xl font-extrabold uppercase tracking-tight text-white font-['DM_Sans'] leading-tight max-w-3xl text-center px-2">
            Privacidade e Exclusividade no Endereço Mais Desejado.
          </h2>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2 text-xs sm:text-sm font-light leading-relaxed tracking-tight text-white/80 text-center w-full">
          <ScrollAnimate direction="left" delay={0.2} className="w-full">
            <div className="group border border-white/15 hover:border-white/40 p-5 sm:p-7 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-md rounded-2xl text-center space-y-3 sm:space-y-4 flex flex-col items-center justify-center h-full hover:scale-[1.02] active:scale-98 hover:shadow-[0_10px_35px_rgba(255,255,255,0.08)] transition-all duration-500 shadow-lg cursor-pointer">
              <p className="text-center font-['DM_Sans'] leading-relaxed group-hover:text-white transition-colors duration-300">
                Situada no enclave mais nobre e reservado da região, esta residência combina a serenidade de um santuário privativo com a conveniência de acesso rápido aos principais centros de conveniência, heliportos, escolas internacionais e restaurantes renomados.
              </p>
              <p className="text-center font-['DM_Sans'] leading-relaxed group-hover:text-white transition-colors duration-300">
                Um endereço rigorosamente planejado para quem valoriza segurança blindada, privacidade absoluta, qualidade de vida e um patrimônio imobiliário em constante valorização.
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate direction="right" delay={0.3} className="w-full">
            <div className="border border-white/15 p-5 sm:p-7 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-md rounded-2xl text-center flex flex-col items-center justify-between h-full hover:border-white/35 transition-all duration-300 shadow-lg gap-3 sm:gap-4">
              <div className="space-y-2.5 sm:space-y-3 w-full">
                {locationHighlights.map((lh, idx) => {
                  const Icon = lh.icon;
                  return (
                    <div
                      key={idx}
                      className="group flex items-center gap-2.5 sm:gap-3 border border-white/10 hover:border-white p-2.5 sm:p-3 rounded-xl bg-white/5 hover:bg-white active:bg-white backdrop-blur-md hover:scale-[1.02] active:scale-95 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 cursor-pointer"
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/80 group-hover:text-black group-active:text-black group-hover:rotate-12 transition-all duration-300 shrink-0" />
                      <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white group-hover:text-black group-active:text-black font-['DM_Sans'] text-left transition-colors duration-300">
                        {lh.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] sm:text-xs font-medium tracking-tight text-white font-['DM_Sans'] leading-snug text-center pt-3 border-t border-white/15">
                "Aqui, o prestígio da localização é a extensão natural do seu legado."
              </p>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
};
