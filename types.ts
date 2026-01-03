
export interface Service {
  id: string;
  category: 'Damen' | 'Herren' | 'Kinder';
  name: string;
  description: string;
  price: string;
  duration: number; // in minutes
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface BookingState {
  service: Service | null;
  stylist: Stylist | null;
  date: string | null;
  time: string | null;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
}

export enum BookingStep {
  SERVICE = 'service',
  STYLIST = 'stylist',
  DATETIME = 'datetime',
  CONFIRMATION = 'confirmation',
  SUCCESS = 'success'
}
