
import { ServiceItem, ProjectItem } from './types';

export const COLORS = {
  primary: '#0084C8', // Blau oficial Miguel Carpintero
  textGrey: '#6D6E71', // Gris oficial del text del logo
  secondary: '#C5A059', // Daurat mat premium
  background: '#F9F9F9',
  white: '#FFFFFF',
  darkNavy: '#003B5C', // Blau fosc per a seccions de contrast
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'reformes-integrals',
    title: 'Reformes Integrals',
    description: 'Transformem habitatges de dalt a baix, optimitzant cada metre quadrat amb acabats d’excel·lència.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'obra-nova',
    title: 'Obra Nova',
    description: 'Construïm la teva llar des dels fonaments, combinant tècniques tradicionals amb arquitectura moderna.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'steel-framing',
    title: 'Steel Framing',
    description: 'Sistema constructiu industrialitzat amb acer lleuger. Rapidesa, precisió i màxima eficiència energètica.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'rehabilitacio',
    title: 'Rehabilitació',
    description: 'Donem una segona vida a edificis històrics i estructures amb respecte pel patrimoni i l’ofici.',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'interiorisme',
    title: 'Interiorisme i Acabats',
    description: 'Disseny d’interiors que reflecteix la teva personalitat a través de materials nobles i detalls únics.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
  }
];

export const PORTFOLIO: ProjectItem[] = [
  { 
    id: 'girona-barri-vell', 
    title: 'Barri Vell Girona', 
    category: 'Rehabilitació', 
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    id: '1', 
    title: 'Àtic a la Diagonal', 
    category: 'Reformes', 
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '2', 
    title: 'Vil·la Empordà', 
    category: 'Obra Nova', 
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: '3', 
    title: 'Loft Industrial Poblenou', 
    category: 'Reformes', 
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800' 
  }
];

export const PROCESS_STEPS = [
  { title: 'Primera Visita', desc: 'Analitzem les teves necessitats i les possibilitats de l’espai.' },
  { title: 'Pressupost Detallat', desc: 'Sense sorpreses. Transparència total en cada partida de l’obra.' },
  { title: 'Execució i Seguiment', desc: 'Direcció d’obra constant amb un único interlocutor.' },
  { title: 'Entrega Clau en Mà', desc: 'Garantia d’acabats impecables i neteja final profunda.' }
];
