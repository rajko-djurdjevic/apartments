export type ActiveView = 'home' | 'services' | 'about' | 'contact';

export type AppSection = 
  | null 
  | 'apartment-2bed' 
  | 'apartment-3bed' 
  | 'living-comfort' 
  | 'kitchen-gallery' 
  | 'outdoor-gallery';

export interface ApartmentType {
  id: '2bed' | '3bed';
  name: string;
  bedrooms: number;
  priceDaily: number;
  priceMonthly: number;
  availability: string;
  isVacant: boolean;
  description: string;
  images: string[];
  keyBullet: string;
  amenities: string[];
}

export interface GallerySection {
  id: 'living-comfort' | 'kitchen-gallery' | 'outdoor-gallery';
  title: string;
  description: string;
  images: string[];
  features: string[];
}

export interface LocationMetric {
  name: string;
  distance: string;
  description: string;
  iconName: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  apartmentType: string;
  duration: string;
  message: string;
}
