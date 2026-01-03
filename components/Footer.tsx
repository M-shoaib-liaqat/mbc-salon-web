
import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#050505] border-t border-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold gold-text serif uppercase tracking-widest">MBC Friseur</h3>
            <p className="text-gray-400">
              Seit Jahren stehen wir für Qualität und Stil. Unser Team aus Experten freut sich darauf, Sie in unserem Salon begrüßen zu dürfen.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#c5a059] hover:border-[#c5a059] transition-all"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#c5a059] hover:border-[#c5a059] transition-all"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Kontakt</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-[#c5a059] mt-1 shrink-0" size={20} />
                <p>{CONTACT_INFO.address}<br />{CONTACT_INFO.city}</p>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="text-[#c5a059] shrink-0" size={20} />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="text-[#c5a059] shrink-0" size={20} />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Öffnungszeiten</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              {CONTACT_INFO.openingHours.map((item) => (
                <div key={item.day} className="flex justify-between items-center py-2 border-b border-gray-900">
                  <span className="text-gray-500 font-medium">{item.day}</span>
                  <span className="text-gray-300 font-bold">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-900 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} MBC Friseur. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6 uppercase tracking-tighter font-bold">
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
            <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors">AGB</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
