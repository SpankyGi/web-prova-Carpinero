
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-sm uppercase tracking-[0.4em] text-neutral-500 mb-4">Contacte</h2>
        <h3 className="text-4xl md:text-5xl font-serif">Comencem a construir <br /> el teu somni?</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-neutral-400">Nom i Cognoms</label>
                <input type="text" className="bg-transparent border-b border-neutral-300 py-3 focus:border-neutral-900 outline-none transition-all" placeholder="Escriu el teu nom" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-neutral-400">Email</label>
                <input type="email" className="bg-transparent border-b border-neutral-300 py-3 focus:border-neutral-900 outline-none transition-all" placeholder="hola@exemple.com" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-neutral-400">Població / Zona</label>
                <input type="text" className="bg-transparent border-b border-neutral-300 py-3 focus:border-neutral-900 outline-none transition-all" placeholder="Barcelona, Empordà..." />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-neutral-400">Tipus de Projecte</label>
                <select className="bg-transparent border-b border-neutral-300 py-3 focus:border-neutral-900 outline-none transition-all appearance-none cursor-pointer">
                  <option>Reforma Integral</option>
                  <option>Obra Nova</option>
                  <option>Rehabilitació</option>
                  <option>Altres</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-xs uppercase font-bold tracking-widest text-neutral-400">Missatge</label>
              <textarea rows={4} className="bg-transparent border-b border-neutral-300 py-3 focus:border-neutral-900 outline-none transition-all resize-none" placeholder="Explica'ns breument el teu projecte..."></textarea>
            </div>

            <button className="bg-neutral-900 text-white px-12 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-[#C5A059] transition-colors w-full md:w-auto">
              Enviar Sol·licitud
            </button>
            <p className="text-[10px] text-neutral-400">
              *En enviar aquest formulari, acceptes la nostra política de privacitat i el tractament de dades per a fins comercials.
            </p>
          </form>
        </div>

        <div className="space-y-10">
          <div>
            <h4 className="text-xs uppercase font-bold tracking-widest text-neutral-400 mb-4">Ubicació</h4>
            <p className="font-medium">Passatge de la Construcció, 12<br />08001 Barcelona</p>
          </div>
          <div>
            <h4 className="text-xs uppercase font-bold tracking-widest text-neutral-400 mb-4">Truca'ns</h4>
            <p className="font-medium text-xl">+34 932 456 789</p>
            <p className="text-sm text-[#C5A059]">Dilluns a Divendres, 08:00 - 18:00</p>
          </div>
          <div>
            <h4 className="text-xs uppercase font-bold tracking-widest text-neutral-400 mb-4">Email</h4>
            <p className="font-medium">projectes@miguelcarpintero.com</p>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 border border-neutral-300 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-all cursor-pointer">In</div>
            <div className="w-10 h-10 border border-neutral-300 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-all cursor-pointer">Ig</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
