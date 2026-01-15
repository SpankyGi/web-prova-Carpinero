
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatbotIA from './components/ChatbotIA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-neutral-200">
      <Navbar />
      <main className="flex-grow">
        {/* Els IDs es mantenen per al sistema de scroll programàtic */}
        <section id="inici"><Hero /></section>
        <section id="serveis" className="py-24 bg-neutral-50"><Services /></section>
        <section id="projectes" className="py-24"><Portfolio /></section>
        <section id="proces" className="py-24 bg-premium-dark text-white"><Process /></section>
        <section id="nosaltres" className="py-24"><About /></section>
        <section id="contacte" className="py-24 bg-neutral-100"><Contact /></section>
      </main>
      <Footer />
      <ChatbotIA />
    </div>
  );
};

export default App;
