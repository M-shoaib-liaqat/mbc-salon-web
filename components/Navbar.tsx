
import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

interface NavbarProps {
  onOpenBooking: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Portfolio', href: '#services' },
    { name: 'Heritage', href: '#about' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-[#121212] py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-10'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-3xl font-bold tracking-[0.2em] bronze-text serif uppercase">MBC</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-[10px] font-bold text-gray-400 hover:text-[#a68966] transition-colors uppercase tracking-[0.4em]">
              {link.name}
            </a>
          ))}
          <div className="h-8 w-[1px] bg-white/10" />
          <button 
            onClick={onOpenBooking}
            className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-white hover:text-[#a68966] transition-colors"
          >
            <Calendar size={14} className="bronze-text" />
            Booking
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden bronze-text" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-0 left-0 w-full h-screen bg-[#121212] flex flex-col justify-center items-center gap-10 animate-fade-in">
          <button onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-6 bronze-text"><X size={32} /></button>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-4xl font-bold serif hover:text-[#a68966] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { onOpenBooking(); setMobileMenuOpen(false); }}
            className="antique-bg antique-text px-12 py-5 rounded-sm font-bold uppercase tracking-widest mt-8"
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
