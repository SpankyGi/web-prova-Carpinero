
import React, { useState } from 'react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tots');

  const filters = ['Tots', 'Reformes', 'Obra Nova', 'Rehabilitació'];

  // Lògica: Si filtrem per "Reformes", també mostrem "Rehabilitació" perquè és un tipus de reforma.
  const filteredProjects = activeFilter === 'Tots' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(project => {
        if (activeFilter === 'Reformes') return project.category === 'Reformes' || project.category === 'Rehabilitació';
        return project.category === activeFilter;
      });

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-sm uppercase tracking-[0.4em] text-neutral-500 mb-4">Portfoli</h2>
          <h3 className="text-4xl md:text-5xl font-serif max-w-lg">Projectes que parlen per si mateixos</h3>
        </div>
        
        <div className="flex flex-wrap gap-6 md:gap-8">
          {filters.map((filter) => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`text-sm tracking-widest uppercase pb-1 transition-all duration-300 border-b-2 ${
                activeFilter === filter 
                  ? 'border-[#0084C8] text-[#0084C8] font-bold' 
                  : 'border-transparent text-neutral-400 hover:text-neutral-900'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 min-h-[600px]">
        {filteredProjects.map((project, idx) => (
          <div 
            key={project.id} 
            className={`group animate-fade-in-up transition-all duration-500 ${idx % 2 !== 0 ? 'md:mt-16' : ''}`}
          >
            <div className="relative overflow-hidden mb-6 aspect-[4/3] bg-neutral-100 shadow-sm border border-neutral-200/50">
              <img 
                src={project.image} 
                alt={project.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-1000 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold mb-1">{project.category}</p>
                <h4 className="text-2xl font-serif group-hover:text-[#0084C8] transition-colors">{project.title}</h4>
              </div>
              <div className="w-10 h-[1px] bg-neutral-300 mt-4 group-hover:w-16 group-hover:bg-[#0084C8] transition-all duration-300"></div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="py-20 text-center text-neutral-400 italic">
          No hi ha projectes en aquesta categoria actualment.
        </div>
      )}

      <div className="mt-24 text-center">
        <button className="px-12 py-4 border border-neutral-200 hover:border-[#0084C8] hover:text-[#0084C8] transition-all uppercase text-[10px] tracking-[0.3em] font-bold">
          Veure la galeria completa
        </button>
      </div>
    </div>
  );
};

export default Portfolio;
