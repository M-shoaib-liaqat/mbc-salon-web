
import { Service, Stylist } from './types';

export const CONTACT_INFO = {
  name: "MBC Friseur",
  address: "Wilmersdorfer Str. 113-114",
  city: "10627 Berlin",
  phone: "030 89635534",
  email: "info@mbcfriseur.de",
  openingHours: [
    { day: "Montag", hours: "10:00 - 19:00" },
    { day: "Dienstag", hours: "10:00 - 19:00" },
    { day: "Mittwoch", hours: "10:00 - 19:00" },
    { day: "Donnerstag", hours: "10:00 - 19:00" },
    { day: "Freitag", hours: "10:00 - 19:00" },
    { day: "Samstag", hours: "10:00 - 18:00" },
    { day: "Sonntag", hours: "Geschlossen" },
  ]
};

export interface GalleryItem {
  url: string;
  title: string;
  category: string;
}

// Curated Unsplash images that focus specifically on high-quality hairstyles and grooming
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1512690196236-4bab3b409501?q=80&w=2070&auto=format&fit=crop",
  interior: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
  details: "https://images.unsplash.com/photo-1599351431247-f10f2169819d?q=80&w=1994&auto=format&fit=crop",
  tools: "https://images.unsplash.com/photo-1593702295094-17256929c447?q=80&w=2070&auto=format&fit=crop",
  gallery: [
    {
      url: "https://images.unsplash.com/photo-1599011176306-4a96f1516d4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFyYmVyJTIwY3V0dGluZyUyMG1lbiUyMHNpZGUlMjBwYXJ0fGVufDB8fDB8fHww://images.unsplash.com/photo-1621605815841-aa889824e312?q=80&w=2070&auto=format&fit=crop",
      title: "Klassischer Side-Part",
      category: "Herren"
    },
    {
      url: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=2070&auto=format&fit=crop",
      title: "Hollywood Waves",
      category: "Damen"
    },
    {
      url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2070&auto=format&fit=crop",
      title: "Präzisions-Styling",
      category: "Damen"
    },
    {
      url: "https://plus.unsplash.com/premium_photo-1658506711778-d56cdeae1b9b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8://images.unsplash.com/photo-1599351431247-f10f2169819d?q=80&w=2070&auto=format&fit=crop",
      title: "Modern Quiff & Fade",
      category: "Herren"
    },
    {
      url: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2070&auto=format&fit=crop",
      title: "Eleganter Bob",
      category: "Damen"
    },
    {
      url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
      title: "Texturierter Low Fade",
      category: "Herren"
    },
    {
      url: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=2070&auto=format&fit=crop",
      title: "Natürliche Balayage",
      category: "Damen"
    },
    {
      url: "https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=2070&auto=format&fit=crop",
      title: "Vollbart Konturierung",
      category: "Herren"
    }
  ]
};

export const SERVICES: Service[] = [
  { id: 'h1', category: 'Herren', name: 'Premium Haircut', description: 'Beratung, Haarwäsche, Kopfmassage, Schnitt & Styling.', price: '32€', duration: 45 },
  { id: 'h2', category: 'Herren', name: 'Beard Grooming', description: 'Konturen, Bartöl-Pflege & Heiße Kompresse.', price: '22€', duration: 30 },
  { id: 'h3', category: 'Herren', name: 'The Royal Treatment', description: 'Kombination aus Premium Haircut & Beard Grooming.', price: '49€', duration: 75 },
  { id: 'd1', category: 'Damen', name: 'Wash, Cut & Blowdry', description: 'Präzisionshaarschnitt inkl. Premium-Pflege.', price: 'ab 55€', duration: 60 },
  { id: 'd2', category: 'Damen', name: 'Color Service', description: 'Individuelle Farbanalyse & Applikation.', price: 'ab 75€', duration: 120 },
  { id: 'd3', category: 'Damen', name: 'Glossing & Care', description: 'Intensive Glanzbehandlung für gesundes Haar.', price: '35€', duration: 45 },
  { id: 'k1', category: 'Kinder', name: 'Kids Cut', description: 'Für unsere jungen Gentlemen & Ladies bis 12 Jahre.', price: '22€', duration: 30 },
];

export const STYLISTS: Stylist[] = [
  { id: 's1', name: 'Marco', role: 'Artistic Director', imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" },
  { id: 's2', name: 'Elena', role: 'Master Colorist', imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop" },
  { id: 's3', name: 'Julian', role: 'Senior Barber', imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1974&auto=format&fit=crop" },
];
