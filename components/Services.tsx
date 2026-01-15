
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center">
        <h2 className="text-sm uppercase tracking-[0.4em] text-neutral-500 mb-4">Els nostres serveis</h2>
        <h3 className="text-4xl md:text-5xl font-serif">Solucions integrals <br /> per a la teva llar i negoci</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {SERVICES.map((service) => (
          <div key={service.id} className="group cursor-pointer">
            <div className="relative h-[350px] overflow-hidden mb-6 bg-neutral-200">
              <img 
                src={service.image} 
                alt={service.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
            </div>
            <h4 className="text-xl font-serif mb-3 group-hover:text-[#C5A059] transition-colors">{service.title}</h4>
            <p className="text-neutral-600 font-light text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
