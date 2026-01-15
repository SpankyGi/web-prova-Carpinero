
import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inici', href: '#inici' },
    { label: 'Serveis', href: '#serveis' },
    { label: 'Projectes', href: '#projectes' },
    { label: 'Procés', href: '#proces' },
    { label: 'Nosaltres', href: '#nosaltres' },
    { label: 'Contacte', href: '#contacte' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'bg-white shadow-xl py-2' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#inici" 
          onClick={(e) => scrollToSection(e, '#inici')}
          className="transition-transform duration-300 hover:scale-105"
        >
          <Logo 
            variant={isScrolled || isMobileMenuOpen ? 'default' : 'white'} 
            className="scale-75 md:scale-90 lg:scale-100 origin-left"
          />
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => scrollToSection(e, item.href)}
              className={`text-[12px] uppercase tracking-widest font-bold hover:text-[#0084C8] transition-all duration-300 cursor-pointer ${
                isScrolled ? 'text-[#6D6E71]' : 'text-white drop-shadow-md'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contacte" 
            onClick={(e) => scrollToSection(e, '#contacte')}
            className={`px-8 py-3 text-[11px] font-bold tracking-[0.2em] uppercase transition-all cursor-pointer shadow-sm ${
              isScrolled 
                ? 'bg-[#0084C8] text-white hover:bg-[#6D6E71]' 
                : 'bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-[#0084C8]'
            }`}
          >
            Pressupost
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-8 h-0.5 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-[#0084C8]' : 'bg-white'} ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-8 h-0.5 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-[#0084C8]' : 'bg-white'} ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-8 h-0.5 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-[#0084C8]' : 'bg-white'} ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`lg:hidden absolute top-0 left-0 w-full h-screen bg-white transition-all duration-500 ease-in-out z-40 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-10 px-6">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-3xl font-serif text-[#0084C8] hover:text-[#6D6E71] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contacte" 
            onClick={(e) => scrollToSection(e, '#contacte')}
            className="w-full max-w-xs text-center py-5 bg-[#0084C8] text-white font-bold tracking-[0.2em] uppercase text-sm shadow-xl"
          >
            Demana Pressupost
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
