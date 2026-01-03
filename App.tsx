
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import StyleConsultant from './components/StyleConsultant';
import BookingSystem from './components/BookingSystem';
import Footer from './components/Footer';
import { STYLISTS, IMAGES, GalleryItem } from './constants';
import { X } from 'lucide-react';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  return (
    <div className="min-h-screen selection:bg-[#a68966] selection:text-white">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        
        {/* Heritage Section - Cream Background for Old Money feel */}
        <section id="about" className="py-40 antique-bg antique-text">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden shadow-2xl">
                  <img 
                    src={IMAGES.interior} 
                    alt="MBC Salon Interior" 
                    className="w-full h-full object-cover grayscale transition-all duration-1000 hover:grayscale-0"
                  />
                </div>
                <div className="absolute -bottom-12 -left-12 bg-[#121212] p-12 text-[#fdfcf0] hidden md:block border border-[#a68966]/20 shadow-2xl">
                  <p className="text-5xl font-bold serif mb-2">12</p>
                  <p className="text-[10px] uppercase tracking-[0.4em] font-bold bronze-text">Jahre Meisterhandwerk</p>
                </div>
              </div>
              
              <div className="space-y-12 pl-0 lg:pl-12">
                <div className="text-[#a68966] text-xs font-bold uppercase tracking-[0.6em]">Das Erbe</div>
                <h2 className="text-5xl md:text-8xl font-bold serif leading-tight tracking-tighter">Charakter, <br /><span className="italic font-normal">der bleibt.</span></h2>
                <p className="text-gray-600 text-lg leading-relaxed max-w-lg font-medium">
                  In einer Welt der Schnelligkeit bieten wir Beständigkeit. Bei MBC Friseur in Berlin-Charlottenburg ist jeder Schnitt eine Hommage an die klassische Barbierkunst.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-8">
                  <div className="space-y-4">
                    <h4 className="font-bold text-xs uppercase tracking-[0.2em] border-b border-black/10 pb-2">Präzision</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Kein Detail ist zu klein. Wir arbeiten mit chirurgischer Genauigkeit für Ihr perfektes Abbild.</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold text-xs uppercase tracking-[0.2em] border-b border-black/10 pb-2">Atmosphäre</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Ein Rückzugsort für den modernen Gentleman und die stilbewusste Dame.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <Services onOpenBooking={() => setIsBookingOpen(true)} />
        </section>

        <StyleConsultant />

        {/* Gallery Section - Reflecting the user's request for hairstyle-focused imagery */}
        <section className="py-32 bg-black">
          <div className="container mx-auto px-6">
            <div className="text-center mb-24">
              <span className="text-[#a68966] text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">Hairstyles & Cuts</span>
              <h2 className="text-5xl md:text-7xl font-bold serif uppercase tracking-tighter italic">Die Gallerie</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
              {IMAGES.gallery.map((item, idx) => (
                <div 
                  key={idx} 
                  className="group overflow-hidden relative aspect-square cursor-pointer"
                  onClick={() => setSelectedGalleryItem(item)}
                >
                   <img 
                    src={item.url} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] group-hover:scale-110" 
                    alt={item.title} 
                   />
                   <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                     <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#a68966] mb-2">{item.category}</span>
                     <span className="text-lg font-bold text-white serif italic">{item.title}</span>
                     <div className="mt-4 w-8 h-[1px] bg-[#a68966]" />
                   </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-40 bg-[#121212]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 gap-8">
              <h2 className="text-6xl md:text-9xl font-bold serif uppercase tracking-tighter">Team.</h2>
              <p className="text-[#a68966] font-bold uppercase tracking-[0.6em] text-xs">Excellence through Expertise</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
              {STYLISTS.map((stylist) => (
                <div key={stylist.id} className="group cursor-pointer">
                   <div className="aspect-[3/4] overflow-hidden mb-10 border border-[#a68966]/10 relative">
                      <img 
                        src={stylist.imageUrl} 
                        alt={stylist.name} 
                        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 grayscale group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-all duration-700 m-4" />
                   </div>
                   <h4 className="text-3xl font-bold serif mb-2 tracking-tight">{stylist.name}</h4>
                   <p className="text-[#a68966] uppercase tracking-[0.4em] text-[10px] font-bold">{stylist.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <BookingSystem isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Gallery Modal */}
      {selectedGalleryItem && (
        <div 
          className="fixed inset-0 z-[200] bg-black/98 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-fade-in"
          onClick={() => setSelectedGalleryItem(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[210]"
            onClick={(e) => { e.stopPropagation(); setSelectedGalleryItem(null); }}
          >
            <X size={40} strokeWidth={1} />
          </button>
          
          <div 
            className="relative max-w-5xl w-full max-h-full flex flex-col items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedGalleryItem.url} 
              alt={selectedGalleryItem.title} 
              className="max-w-full max-h-[75vh] object-contain border border-[#a68966]/20 shadow-2xl mb-8"
            />
            <div className="text-center space-y-2">
               <p className="text-[10px] uppercase tracking-[0.6em] text-[#a68966] font-bold">{selectedGalleryItem.category}</p>
               <h3 className="text-3xl md:text-5xl font-bold serif italic text-white">{selectedGalleryItem.title}</h3>
               <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 pt-4">MBC Friseur Berlin — Wilmersdorfer Str.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
