
import React, { useState } from 'react';
import { X, Check, User, ChevronLeft } from 'lucide-react';
import { SERVICES, STYLISTS } from '../constants';
import { BookingState, BookingStep, Service, Stylist } from '../types';

interface BookingSystemProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingSystem: React.FC<BookingSystemProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<BookingStep>(BookingStep.SERVICE);
  const [booking, setBooking] = useState<BookingState>({
    service: null,
    stylist: null,
    date: null,
    time: null,
    customer: { name: '', email: '', phone: '' }
  });

  if (!isOpen) return null;

  const handleServiceSelect = (service: Service) => {
    setBooking({ ...booking, service });
    setStep(BookingStep.STYLIST);
  };

  const handleStylistSelect = (stylist: Stylist) => {
    setBooking({ ...booking, stylist });
    setStep(BookingStep.DATETIME);
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setBooking({ ...booking, date, time });
    setStep(BookingStep.CONFIRMATION);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(BookingStep.SUCCESS);
  };

  const reset = () => {
    setStep(BookingStep.SERVICE);
    setBooking({
      service: null, stylist: null, date: null, time: null,
      customer: { name: '', email: '', phone: '' }
    });
    onClose();
  };

  const categories = Array.from(new Set(SERVICES.map(s => s.category)));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
      <div className="bg-[#1a1a1a] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm border border-[#a68966]/20 relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-[#a68966] transition-colors z-50">
          <X size={28} />
        </button>

        <div className="p-10 md:p-16">
          <div className="mb-12">
            <h2 className="text-4xl font-bold serif mb-2">
              {step === BookingStep.SERVICE && "Wählen Sie Ihren Service"}
              {step === BookingStep.STYLIST && "Ihr Experte"}
              {step === BookingStep.DATETIME && "Bevorzugter Termin"}
              {step === BookingStep.CONFIRMATION && "Ihre Details"}
              {step === BookingStep.SUCCESS && "Reservierung Erfolgreich"}
            </h2>
            <div className="flex gap-1 mt-6">
              {[1, 2, 3, 4].map((i, idx) => (
                <div key={i} className={`h-[2px] flex-1 transition-all duration-700 ${idx <= [BookingStep.SERVICE, BookingStep.STYLIST, BookingStep.DATETIME, BookingStep.CONFIRMATION].indexOf(step) ? 'bg-[#a68966]' : 'bg-gray-800'}`} />
              ))}
            </div>
          </div>

          {step === BookingStep.SERVICE && (
            <div className="space-y-12">
              {categories.map(cat => (
                <div key={cat}>
                  <h3 className="text-xs font-bold text-[#a68966] uppercase tracking-[0.3em] mb-6">{cat}</h3>
                  <div className="grid gap-4">
                    {SERVICES.filter(s => s.category === cat).map(service => (
                      <button 
                        key={service.id}
                        onClick={() => handleServiceSelect(service)}
                        className="flex justify-between items-center p-6 bg-[#222] hover:bg-[#a68966] hover:text-white transition-all duration-300 text-left group"
                      >
                        <div>
                          <p className="text-lg font-bold mb-1">{service.name}</p>
                          <p className="text-xs opacity-60 uppercase tracking-widest">{service.duration} Min</p>
                        </div>
                        <p className="text-xl font-bold">{service.price}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === BookingStep.STYLIST && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STYLISTS.map(stylist => (
                <button 
                  key={stylist.id}
                  onClick={() => handleStylistSelect(stylist)}
                  className="flex items-center gap-6 p-6 bg-[#222] hover:bg-[#a68966] hover:text-white transition-all duration-300 text-left"
                >
                  <img src={stylist.imageUrl} alt={stylist.name} className="w-16 h-16 rounded-full object-cover grayscale" />
                  <div>
                    <p className="text-lg font-bold">{stylist.name}</p>
                    <p className="text-xs opacity-60 uppercase tracking-widest">{stylist.role}</p>
                  </div>
                </button>
              ))}
              <button 
                  onClick={() => handleStylistSelect({ id: 'any', name: 'Nächste Verfügbarkeit', role: 'Keine Präferenz', imageUrl: '' })}
                  className="flex items-center gap-6 p-6 bg-[#222] hover:bg-[#a68966] hover:text-white transition-all duration-300 text-left border border-dashed border-[#a68966]/30"
                >
                  <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center"><User size={24} /></div>
                  <div>
                    <p className="text-lg font-bold">Nächster Freier</p>
                    <p className="text-xs opacity-60 uppercase tracking-widest">Zeitoptimiert</p>
                  </div>
              </button>
            </div>
          )}

          {step === BookingStep.DATETIME && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(t => (
                  <button 
                   key={t}
                   onClick={() => handleDateTimeSelect('Heute', t)}
                   className="py-4 bg-[#222] hover:bg-[#a68966] hover:text-white transition-all font-bold text-center"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === BookingStep.CONFIRMATION && (
            <form onSubmit={handleConfirm} className="space-y-8">
              <div className="bg-black/40 p-8 border-l-2 border-[#a68966] space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Gewählt</span>
                  <span className="font-bold text-[#a68966]">{booking.service?.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Zeitpunkt</span>
                  <span className="font-bold">{booking.date} um {booking.time} Uhr</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <input 
                  type="text" required placeholder="Ihr vollständiger Name" 
                  className="w-full bg-[#222] border-b border-gray-800 p-4 focus:outline-none focus:border-[#a68966] transition-all"
                  value={booking.customer.name} onChange={e => setBooking({...booking, customer: {...booking.customer, name: e.target.value}})}
                />
                <input 
                  type="email" required placeholder="E-Mail für Bestätigung" 
                  className="w-full bg-[#222] border-b border-gray-800 p-4 focus:outline-none focus:border-[#a68966] transition-all"
                  value={booking.customer.email} onChange={e => setBooking({...booking, customer: {...booking.customer, email: e.target.value}})}
                />
                <input 
                  type="tel" required placeholder="Telefonnummer" 
                  className="w-full bg-[#222] border-b border-gray-800 p-4 focus:outline-none focus:border-[#a68966] transition-all"
                  value={booking.customer.phone} onChange={e => setBooking({...booking, customer: {...booking.customer, phone: e.target.value}})}
                />
              </div>

              <button type="submit" className="w-full bg-[#a68966] text-white py-6 rounded-sm font-bold text-lg hover:bg-white hover:text-black transition-all shadow-2xl uppercase tracking-widest">
                Termin Bestätigen
              </button>
            </form>
          )}

          {step === BookingStep.SUCCESS && (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-24 h-24 border border-[#a68966] text-[#a68966] rounded-full flex items-center justify-center mx-auto mb-10">
                <Check size={48} />
              </div>
              <h3 className="text-4xl font-bold serif mb-4">Vielen Dank.</h3>
              <p className="text-gray-500 mb-12 max-w-sm mx-auto leading-relaxed">Ihre Reservierung für den {booking.date} um {booking.time} Uhr ist im Kalender vermerkt.</p>
              <button onClick={reset} className="border border-[#a68966] text-[#a68966] px-16 py-5 rounded-sm font-bold hover:bg-[#a68966] hover:text-white transition-all uppercase tracking-widest text-sm">
                Fertig
              </button>
            </div>
          )}

          {step !== BookingStep.SERVICE && step !== BookingStep.SUCCESS && (
            <button 
              onClick={() => {
                if(step === BookingStep.STYLIST) setStep(BookingStep.SERVICE);
                if(step === BookingStep.DATETIME) setStep(BookingStep.STYLIST);
                if(step === BookingStep.CONFIRMATION) setStep(BookingStep.DATETIME);
              }}
              className="mt-12 flex items-center gap-2 text-gray-500 hover:text-[#a68966] transition-colors text-xs uppercase tracking-[0.3em] font-bold"
            >
              <ChevronLeft size={16} /> Zurück
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;
