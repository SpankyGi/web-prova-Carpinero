
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2 relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-neutral-100 -z-10"></div>
          {/* Imatge de detall arquitectònic amb URL verificada */}
          <div className="w-full h-[600px] overflow-hidden bg-neutral-200 shadow-xl border border-neutral-100">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000" 
              alt="Detall de construcció premium" 
              className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-[#003B5C] text-white p-10 hidden md:block shadow-2xl">
            <p className="text-4xl font-serif mb-1 text-[#C5A059]">20+</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-300">Anys d’ofici artesanal</p>
          </div>
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-sm uppercase tracking-[0.4em] text-neutral-500 mb-4">Sobre Nosaltres</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Miguel Carpintero: <br />Passió per l'ofici</h3>
          <div className="space-y-6 text-neutral-600 font-light leading-relaxed text-lg">
            <p>
              Fundada sota el principi de la qualitat sense concessions, la nostra empresa ha evolucionat des d’un petit taller de fusteria fins a convertir-se en un referent de la construcció i la reforma d'alta gamma.
            </p>
            <p>
              No només aixequem parets; creem entorns on la vida succeeix. Ens apassionen els materials naturals, l'arquitectura honesta i el treball meticulós que perdura en el temps.
            </p>
            <p>
              El nostre equip està format per mestres artesans i tècnics compromesos que comparteixen una visió: l’excel·lència és l’únic camí per transformar un habitatge en una llar.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-neutral-100 pt-10">
            <div>
              <h5 className="font-serif text-xl mb-2 italic text-[#003B5C]">Honestedat</h5>
              <p className="text-sm text-neutral-500">Pressupostos tancats i terminis reals.</p>
            </div>
            <div>
              <h5 className="font-serif text-xl mb-2 italic text-[#003B5C]">Proximitat</h5>
              <p className="text-sm text-neutral-500">Acompanyament personal en cada fase.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
