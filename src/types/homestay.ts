export type NavTab = 'home' | 'houses' | 'bookings' | 'contact';

export type HouseCategory = 'all' | 'couple' | 'family' | 'paddy' | 'bamboo';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface House {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  viewLabel: string;
  categoryTags: Array<Exclude<HouseCategory, 'all'>>;
  highlights: string[];
  amenities: string[];
}

export interface Activity {
  id: string;
  number: string;
  title: string;
  timeRange: string;
  duration: string;
  feeLabel: string;
  description: string;
}

export interface BookingAddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  unitLabel: string;
}

export interface BookingRecord {
  id: string;
  code: string;
  houseId: string;
  houseName: string;
  houseImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  roomSubtotal: number;
  addOns: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  addOnSubtotal: number;
  totalPrice: number;
  guestName: string;
  guestPhone: string;
  guestLineId: string;
  specialNote: string;
  status: BookingStatus;
  createdAt: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
