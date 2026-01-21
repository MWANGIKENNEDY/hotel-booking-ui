export interface Room {
  id: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite' | 'presidential';
  price: number;
  image: string;
  amenities: string[];
  maxGuests: number;
  description: string;
}

export interface SearchParams {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  room?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: string;
}

export interface SearchFilters {
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  room: string;
  minPrice: number;
  maxPrice: number;
  page: number;
}