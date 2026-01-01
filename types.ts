
export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface BookingData {
  name: string;
  phone: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}

export interface BookingRecord extends BookingData {
  id: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'completed';
}

export enum AppSection {
  HOME = 'home',
  SERVICES = 'services',
  GALLERY = 'gallery',
  BOOKING = 'booking',
  CONSULTANT = 'consultant',
  SCHEDULE = 'schedule',
  ADMIN = 'admin'
}
