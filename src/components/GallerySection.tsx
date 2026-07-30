import React, { useState } from 'react';
import { ScrollAnimate } from './ScrollAnimate';
import { Maximize2, X } from 'lucide-react';

const catalogImages = [
  {
    id: 1,
    title: 'Fachada Monumental',
    category: 'Arquitetura Autoral',
    description: 'Imponência visual revestida em pedra natural vulcânica e caixilhos pretos minimalistas.',
    src: '/Frame2/Frame1/ezgif-frame-030.jpg'
  },
  {
    id: 2,
    title: 'Living Integrado & Pé-direito Duplo',
    category: 'Interiores & Amplitude',
    description: 'Espaço com mais de 7m de altura livre, conectando salas e áreas sociais.',
    src: '/Frame2/ezgif-frame-100.jpg'
  },
  {
    id: 3,
    title: 'Piscina Infinitum & Deck',
    category: 'Área Externa & Lazer',
    description: 'Oásis particular aquecido com prainha e deck em madeira náutica.',
    src: '/Frame2/ezgif-frame-280.jpg'
  },
  {
    id: 4,
    title: 'Cozinha Gourmet Chef',
    category: 'Gastronomia & Convivência',
    description: 'Ilha central em quartzito esculpido integrada diretamente ao deck externo.',
    src: '/Frame2/Frame1/ezgif-frame-280.jpg'
  },
  {
    id: 5,
    title: 'Suíte Master Private',
    category: 'Refúgio Exclusivo',
    description: 'Ambiente amplo com closet duplo, sala de banho e acesso à varanda privativa.',
    src: '/Frame2/Frame1/ezgif-frame-180.jpg'
  },
  {
    id: 6,
    title: 'Paisagismo Tropical & Iluminação',
    category: 'Natureza & Atmosfera',
    description: 'Vegetação exuberante que oferece privacidade e iluminação noturna cênica em LED.',
    src: '/Frame2/Frame1/ezgif-frame-090.jpg'
  }
];

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<typeof catalogImages[0] | null>(null);

  return (
    <section id="galeria" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-white/15 overflow-hidden text-center flex flex-col items-center">
      <div className="mb-8 sm:mb-10 flex flex-col items-center text-center">
        <ScrollAnimate direction="up" className="flex justify-center w-full">
          <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/50 block mb-2 font-['DM_Sans'] text-center">
            03. CATÁLOGO VISUAL &amp; ARQUITETURA
          </span>
        </ScrollAnimate>

        <ScrollAnimate direction="up" delay={0.1} className="flex justify-center w-full">
          <h2 className="text-lg sm:text-3xl font-extrabold uppercase tracking-tight text-white font-['DM_Sans'] leading-tight text-center max-w-3xl px-2">
            Galeria Privada da Residência.
          </h2>
        </ScrollAnimate>
      </div>

      {/* 6 Image Catalog Grid with Mobile Touch Optimizations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full text-center">
        {catalogImages.map((imgItem, index) => (
          <ScrollAnimate
            key={imgItem.id}
            direction="up"
            delay={0.05 * index}
            className="w-full"
          >
            <div
              onClick={() => setSelectedImage(imgItem)}
              className="group relative rounded-2xl overflow-hidden border border-white/15 hover:border-white/50 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-md shadow-xl transition-all duration-500 cursor-pointer hover:-translate-y-1 active:scale-98"
            >
              {/* Image */}
              <div className="w-full h-44 sm:h-52 overflow-hidden relative">
                <img
                  src={imgItem.src}
                  alt={imgItem.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 border border-white/20 backdrop-blur-md flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
              </div>

              {/* Text Info */}
              <div className="p-3.5 sm:p-4 text-left space-y-1 bg-black/40 backdrop-blur-sm border-t border-white/10">
                <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white/50 block font-['DM_Sans']">
                  {imgItem.category}
                </span>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-tight text-white font-['DM_Sans']">
                  {imgItem.title}
                </h3>
                <p className="text-[11px] sm:text-xs font-light text-white/70 line-clamp-2 leading-snug font-['DM_Sans']">
                  {imgItem.description}
                </p>
              </div>
            </div>
          </ScrollAnimate>
        ))}
      </div>

      {/* Lightbox Modal for Mobile Touch & Desktop */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-xl animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-black/85 border border-white/20 rounded-2xl overflow-hidden shadow-2xl p-3.5 sm:p-6 flex flex-col gap-3 sm:gap-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-black flex items-center justify-center text-white transition-all cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="w-full h-[45vh] sm:h-[60vh] rounded-xl overflow-hidden">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            <div className="text-left space-y-1 px-1 sm:px-2">
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.25em] uppercase text-white/50 block font-['DM_Sans']">
                {selectedImage.category}
              </span>
              <h3 className="text-sm sm:text-lg font-bold uppercase text-white font-['DM_Sans']">
                {selectedImage.title}
              </h3>
              <p className="text-[11px] sm:text-xs font-light text-white/80 font-['DM_Sans']">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
