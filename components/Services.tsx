
import React from 'react';
import { SERVICES } from '../constants';

interface ServicesProps {
  onOpenBooking: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  const categories = Array.from(new Set(SERVICES.map(s => s.category)));

  return (
    <section className="py-32 bg-[#121212]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-bold serif mb-6">Service Menü</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Jeder Haarschnitt ist ein Unikat. Wir nehmen uns die Zeit, Ihre individuelle Struktur und Ihren Stil zu verstehen.
            </p>
          </div>
          <div className="text-right">
             <div className="text-[#a68966] text-xs uppercase tracking-[0.5em] mb-2">Exzellenz garantiert</div>
             <div className="h-[1px] w-48 bg-[#a68966]/30 ml-auto" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-16">
          {categories.map((cat) => (
            <div key={cat} className="space-y-10">
              <h3 className="text-sm font-bold text-[#a68966] uppercase tracking-[0.4em] border-b border-[#a68966]/10 pb-4">{cat}</h3>
              <div className="space-y-12">
                {SERVICES.filter(s => s.category === cat).map((service) => (
                  <div key={service.id} className="group">
                    <div className="flex justify-between items-baseline mb-3">
                      <h4 className="text-xl font-bold tracking-tight group-hover:text-[#a68966] transition-colors duration-300">
                        {service.name}
                      </h4>
                      <span className="font-bold text-lg">{service.price}</span>
                    </div>
                    <p className="text-sm text-gray-500 max-w-md leading-relaxed">
                      {service.description} — <span className="italic">{service.duration} Min</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
           <div className="inline-block p-1 border border-[#a68966]/20 rounded-full">
             <button 
              onClick={onOpenBooking}
              className="bg-[#a68966] text-white px-16 py-6 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 shadow-xl"
             >
               Komplette Auswahl Ansehen
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
