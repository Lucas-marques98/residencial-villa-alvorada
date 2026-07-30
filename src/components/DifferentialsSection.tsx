import React from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import {
  Compass,
  Maximize2,
  Layers,
  Sun,
  Utensils,
  Waves,
  Trees,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

const allDifferentials = [
  {
    id: '01',
    icon: Compass,
    title: 'Arquitetura Escultórica & Atemporal',
    description: 'Projeto exclusivo com volumetrias marcantes e fachada em pedra vulcânica e madeira nobre.'
  },
  {
    id: '02',
    icon: Maximize2,
    title: 'Pé-direito Duplo Monumental',
    description: 'Vão livre espetacular com mais de 7 metros de altura que transmite imponência e luz.'
  },
  {
    id: '03',
    icon: Layers,
    title: 'Living Integrado & Conceito Aberto',
    description: 'Estar, jantar e cozinha fluindo continuamente para elevar a arte de receber.'
  },
  {
    id: '04',
    icon: Sun,
    title: 'Painéis Envidraçados & Luz Natural',
    description: 'Caixilhos minimalistas do piso ao teto integrados com a paisagem natural.'
  },
  {
    id: '05',
    icon: Utensils,
    title: 'Cozinha Gourmet Chef com Ilha',
    description: 'Bancadas em quartzito esculpido e acesso direto ao deck de convivência.'
  },
  {
    id: '06',
    icon: Waves,
    title: 'Oásis com Piscina Infinitum & Deck',
    description: 'Piscina aquecida revestida em pedra natural com prainha e deck náutico.'
  },
  {
    id: '07',
    icon: Trees,
    title: 'Paisagismo Tropical Privativo',
    description: 'Vegetação exuberante planejada para oferecer privacidade total e frescor.'
  },
  {
    id: '08',
    icon: Sparkles,
    title: 'Acabamentos em Pedras Nobres',
    description: 'Materiais de altíssimo padrão, louças importadas e iluminação cênica noturna.'
  },
  {
    id: '09',
    icon: ShieldCheck,
    title: 'Automação & Segurança 24h',
    description: 'Sistema completo de automação residencial, fechaduras inteligentes e guarita blindada.'
  }
];

export const DifferentialsSection: React.FC = () => {
  return (
    <section id="diferenciais" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15 overflow-hidden text-center flex flex-col items-center">
      <div className="mb-8 sm:mb-10 flex flex-col items-center text-center">
        <ScrollAnimate direction="up" className="flex justify-center w-full">
          <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/50 block mb-2 font-['DM_Sans'] text-center">
            04. ENGENHARIA DE DETALHES
          </span>
        </ScrollAnimate>

        <ScrollAnimate direction="up" delay={0.1} className="flex justify-center w-full">
          <h2 className="text-lg sm:text-3xl font-extrabold uppercase tracking-tight text-white font-['DM_Sans'] leading-tight text-center max-w-3xl px-2">
            9 Atributos Únicos de uma Residência Incomparável.
          </h2>
        </ScrollAnimate>
      </div>

      {/* 3x3 Grid (9 attributes) Mobile Responsive & Touch Optimized */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 w-full text-center">
        {allDifferentials.map((item, index) => {
          const Icon = item.icon;
          return (
            <ScrollAnimate
              key={item.id}
              direction="up"
              delay={0.04 * (index % 3)}
              className="w-full"
            >
              <div className="group relative border border-white/15 hover:border-white p-4 sm:p-5 flex flex-col items-center justify-center bg-gradient-to-b from-black/60 via-black/40 to-black/70 hover:bg-white active:bg-white backdrop-blur-md rounded-2xl hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-[1.02] active:scale-95 transition-all duration-300 h-full text-center cursor-pointer">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center mb-2.5 sm:mb-3 group-hover:bg-black group-hover:text-white group-active:bg-black group-active:text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-sm">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-white group-active:text-white transition-colors duration-300" />
                </div>
                <span className="text-[8px] sm:text-[9px] font-extrabold tracking-[0.2em] sm:tracking-[0.25em] text-white/40 group-hover:text-black/50 group-active:text-black/50 block mb-1 font-['DM_Sans'] text-center transition-colors duration-300">
                  ESPECIFICAÇÃO {item.id}
                </span>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-tight text-white group-hover:text-black group-active:text-black mb-1 font-['DM_Sans'] text-center transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs font-light text-white/70 group-hover:text-black/80 group-active:text-black/80 leading-relaxed font-['DM_Sans'] text-center transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            </ScrollAnimate>
          );
        })}
      </div>
    </section>
  );
};
