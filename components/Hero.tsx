
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center bg-[#003B5C]">
      {/* Video Background Container */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105"
          poster="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1920"
        >
          {/* El navegador bloqueja el vídeo per CORS si es serveix des de miguelcarpintero.com sense permís.
              Hem posat una imatge poster d'alta gamma per garantir que el disseny no falli mai. */}
          <source 
            src="https://www.miguelcarpintero.com/assets/videos/m_carpintero_720.webm" 
            type="video/webm" 
          />
          <source 
            src="https://www.miguelcarpintero.com/assets/videos/m_carpintero_720.mp4" 
            type="video/mp4" 
          />
        </video>
        
        {/* Gradients de contrast per millorar la llegibilitat */}
        <div className="absolute inset-0 bg-[#002A42]/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#001A29] via-transparent to-black/20"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full text-white">
        <div className="max-w-2xl animate-fade-in-up">
          <h1 className="text-5xl md:text-8xl font-serif leading-[1.1] mb-8 drop-shadow-2xl">
            L’art de <br /> <span className="italic text-[#C5A059]">transformar</span> espais
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light mb-12 leading-relaxed drop-shadow-lg max-w-xl">
            Projectes de construcció i reforma integral amb un enfocament artesanal, sobri i d’alta gamma. Donem forma a la teva visió amb excel·lència tècnica.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#projectes" className="bg-[#C5A059] hover:bg-[#b08e4d] text-white px-12 py-5 font-bold transition-all text-center shadow-2xl uppercase text-[10px] tracking-[0.3em]">
              Explora els projectes
            </a>
            <a href="#contacte" className="bg-white/5 backdrop-blur-xl hover:bg-white/20 text-white border border-white/20 px-12 py-5 font-bold transition-all text-center uppercase text-[10px] tracking-[0.3em]">
              Demana pressupost
            </a>
          </div>
        </div>
      </div>

      {/* Indicador de scroll minimalista */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-70">
        <span className="text-[9px] uppercase tracking-[0.5em] text-white font-bold">Descobreix més</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#C5A059] to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
