
import React, { useState, useRef } from 'react';
import { Sparkles, Camera, Send, Loader2 } from 'lucide-react';
import { geminiService } from '../services/geminiService';

const StyleConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleConsult = async () => {
    if (!prompt.trim() && !image) return;
    setIsLoading(true);
    setResponse(null);
    const base64Image = image ? image.split(',')[1] : undefined;
    const result = await geminiService.getStyleSuggestion(prompt, base64Image);
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <section className="py-40 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#a68966]/5 -skew-x-12 transform translate-x-1/2" />
      
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1 text-left space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-none bg-[#a68966]/10 text-[#a68966] border border-[#a68966]/20">
              <Sparkles size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em]">AI Concierge</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold serif leading-tight">Digitaler <br />Style-Berater.</h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md">
              Unsere exklusive KI analysiert Ihre Merkmale und schlägt Ihnen den idealen Look für Ihren Typ vor.
            </p>
          </div>

          <div className="flex-1 w-full">
            <div className="bg-[#121212] p-10 border border-[#a68966]/20 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
              <div className="space-y-8">
                <textarea 
                  placeholder="Beschreiben Sie Ihren Wunsch-Stil..."
                  className="w-full h-40 bg-black/30 border-b border-white/10 p-4 focus:outline-none focus:border-[#a68966] transition-all resize-none text-white font-medium"
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                />
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-[#a68966] transition-colors"
                  >
                    <Camera size={18} className="text-[#a68966]" />
                    {image ? 'Foto ändern' : 'Portrait Hochladen'}
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                  {image && <div className="w-12 h-12 rounded-sm overflow-hidden border border-[#a68966]"><img src={image} className="w-full h-full object-cover" alt="Preview" /></div>}
                </div>

                <button 
                  onClick={handleConsult}
                  disabled={isLoading || (!prompt.trim() && !image)}
                  className="w-full bg-[#a68966] text-white py-6 font-bold flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all disabled:opacity-30 uppercase tracking-[0.3em] text-xs"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Send size={16} />}
                  Analyse Starten
                </button>
              </div>

              {response && (
                <div className="mt-12 pt-12 border-t border-white/5 animate-fade-in">
                  <h4 className="text-xs font-bold text-[#a68966] uppercase tracking-[0.4em] mb-6 flex items-center gap-2">
                    <Sparkles size={14} /> Die Empfehlung
                  </h4>
                  <div className="text-gray-400 text-sm leading-relaxed serif italic">
                    {response}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StyleConsultant;
