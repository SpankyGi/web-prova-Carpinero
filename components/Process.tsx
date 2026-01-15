
import React from 'react';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-sm uppercase tracking-[0.4em] text-[#C5A059] mb-4">Com treballem</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-8">Un procés meticulós per a resultats perfectes</h3>
          <p className="text-neutral-300 font-light text-lg mb-12 leading-relaxed">
            Entenem que una obra és una inversió emocional i econòmica important. Per això, el nostre mètode es basa en el rigor, la transparència i l’atenció obsessiva al detall sota el paraigua de la nostra experiència.
          </p>
          <a href="#contacte" className="inline-block border-b border-[#C5A059] text-[#C5A059] pb-1 font-medium hover:text-white hover:border-white transition-all">
            Inicia el teu projecte amb nosaltres
          </a>
        </div>

        <div className="space-y-12">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={step.title} className="flex gap-8 group">
              <span className="text-4xl font-serif text-[#002A42] group-hover:text-[#C5A059] transition-colors">0{idx + 1}</span>
              <div>
                <h4 className="text-xl font-medium mb-2">{step.title}</h4>
                <p className="text-neutral-400 font-light text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Process;
