import React, { useState, useEffect } from 'react';
import { Gem, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Don't hide header if mobile menu is open
      if (!mobileMenuOpen) {
        if (currentScrollY > lastScrollY && currentScrollY > 50) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full bg-black/90 border-b border-white/15 backdrop-blur-xl transition-all duration-500 ease-in-out ${
        isVisible
          ? 'translate-y-0 opacity-100 py-3 sm:py-4 shadow-xl'
          : '-translate-y-full opacity-0 pointer-events-none py-3 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300">
            <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-black group-hover:rotate-12 transition-all duration-300" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em] font-extrabold uppercase font-['DM_Sans'] text-white group-hover:tracking-[0.4em] transition-all duration-300">
              VILLA ALVORADA
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.2em] opacity-60 uppercase font-['DM_Sans'] text-white/80">
              Alto Padrão
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] font-bold tracking-[0.25em] uppercase">
          <a href="#sobre" className="hover:text-white hover:scale-105 transition-all duration-300 text-white/85">
            O Imóvel
          </a>
          <a href="#galeria" className="hover:text-white hover:scale-105 transition-all duration-300 text-white/85">
            Catálogo
          </a>
          <a href="#diferenciais" className="hover:text-white hover:scale-105 transition-all duration-300 text-white/85">
            Diferenciais
          </a>
          <a href="#localizacao" className="hover:text-white hover:scale-105 transition-all duration-300 text-white/85">
            Localização
          </a>
          <a
            href="#agendar"
            className="hover:bg-white hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] border border-white/30 px-4 py-1.5 transition-all duration-300 rounded-full"
          >
            Agendar Visita
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white hover:text-black transition-all cursor-pointer"
          aria-label="Abrir Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-black/95 border-b border-white/20 backdrop-blur-2xl px-6 py-6 flex flex-col gap-4 mt-3 animate-fadeIn">
          <a
            href="#sobre"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xs font-bold tracking-[0.3em] uppercase text-white/90 hover:text-white py-2 border-b border-white/10 flex items-center justify-between"
          >
            <span>O Imóvel</span>
            <span className="text-white/40">01</span>
          </a>
          <a
            href="#galeria"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xs font-bold tracking-[0.3em] uppercase text-white/90 hover:text-white py-2 border-b border-white/10 flex items-center justify-between"
          >
            <span>Catálogo Visual</span>
            <span className="text-white/40">02</span>
          </a>
          <a
            href="#diferenciais"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xs font-bold tracking-[0.3em] uppercase text-white/90 hover:text-white py-2 border-b border-white/10 flex items-center justify-between"
          >
            <span>Diferenciais</span>
            <span className="text-white/40">03</span>
          </a>
          <a
            href="#localizacao"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xs font-bold tracking-[0.3em] uppercase text-white/90 hover:text-white py-2 border-b border-white/10 flex items-center justify-between"
          >
            <span>Localização</span>
            <span className="text-white/40">04</span>
          </a>
          <a
            href="#agendar"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 text-center text-xs font-bold tracking-[0.3em] uppercase text-black bg-white py-3 rounded-full shadow-lg"
          >
            Agendar Visita Exclusiva
          </a>
        </div>
      )}
    </header>
  );
};
