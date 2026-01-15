
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#002A42] text-white py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          {/* Logo en el footer */}
          <Logo variant="monochrome" className="opacity-80 grayscale brightness-200" />
          
          <div className="flex flex-wrap justify-center gap-8 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">Avís Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacitat</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>

          <div className="text-right">
            <p className="text-[10px] text-neutral-500 tracking-widest uppercase">
              © {new Date().getFullYear()} Miguel Carpintero
            </p>
            <p className="text-[9px] text-neutral-600 mt-1">
              Excel·lència en cada detall constructiu.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
