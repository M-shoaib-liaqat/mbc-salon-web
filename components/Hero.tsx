
import React from 'react';
import { IMAGES } from '../constants';

interface HeroProps {
  onOpenBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-black">
      {/* Background with parallax-like scaling effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 hero-vignette z-10" />
        <img 
          src={IMAGES.hero} 
          alt="MBC Friseur Heritage" 
          className="w-full h-full object-cover opacity-90 scale-105"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <div className="overflow-hidden mb-6">
            <p className="text-[#a68966] font-bold uppercase tracking-[0.5em] text-xs md:text-sm animate-slide-up">
              Established Excellence Berlin
            </p>
          </div>
          
          <h1 className="text-6xl md:text-[10rem] font-bold serif leading-[0.85] mb-12 tracking-tighter">
            Perfect <br />
            <span className="italic font-normal">Details.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-10">
            <button 
              onClick={onOpenBooking}
              className="antique-bg antique-text px-14 py-6 rounded-none font-bold text-xs uppercase tracking-[0.3em] hover:bg-[#a68966] hover:text-white transition-all duration-700 shadow-2xl"
            >
              Termin Buchen
            </button>
            <div className="flex flex-col gap-1 border-l border-[#a68966]/30 pl-8">
              <span className="text-[10px] uppercase tracking-widest text-gray-500">Location</span>
              <span className="text-sm font-bold uppercase tracking-widest">Wilmersdorfer Str. 114</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 z-20 flex flex-col items-end gap-6">
         <div className="h-20 w-[1px] bg-gradient-to-t from-[#a68966] to-transparent" />
         <p className="[writing-mode:vertical-lr] uppercase tracking-[0.5em] text-[10px] text-[#a68966] font-bold">
           Est. 2012
         </p>
      </div>
    </div>
  );
};

export default Hero;
