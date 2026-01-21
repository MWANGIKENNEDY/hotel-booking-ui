import { Room } from '@/types/hotel';

export const dummyRooms: Room[] = [
  {
    id: '1',
    name: 'Ocean View Standard',
    type: 'standard',
    price: 120,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV'],
    maxGuests: 2,
    description: 'Comfortable standard room with ocean view'
  },
  {
    id: '2',
    name: 'Garden Standard',
    type: 'standard',
    price: 100,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Garden View'],
    maxGuests: 2,
    description: 'Peaceful standard room overlooking the garden'
  },
  {
    id: '3',
    name: 'Deluxe Ocean Suite',
    type: 'deluxe',
    price: 250,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Ocean View', 'Balcony'],
    maxGuests: 3,
    description: 'Spacious deluxe room with private balcony and ocean view'
  },
  {
    id: '4',
    name: 'Deluxe City View',
    type: 'deluxe',
    price: 200,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'City View', 'Mini Bar'],
    maxGuests: 3,
    description: 'Modern deluxe room with stunning city views'
  },
  {
    id: '5',
    name: 'Executive Suite',
    type: 'suite',
    price: 400,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Living Area', 'Kitchen', 'Balcony'],
    maxGuests: 4,
    description: 'Luxurious suite with separate living area and full kitchen'
  },
  {
    id: '6',
    name: 'Penthouse Suite',
    type: 'suite',
    price: 600,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Living Area', 'Kitchen', 'Terrace', 'Jacuzzi'],
    maxGuests: 6,
    description: 'Premium suite with private terrace and jacuzzi'
  },
  {
    id: '7',
    name: 'Presidential Villa',
    type: 'presidential',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Private Pool', 'Butler Service', 'Kitchen', 'Multiple Bedrooms'],
    maxGuests: 8,
    description: 'Ultimate luxury villa with private pool and butler service'
  },
  {
    id: '8',
    name: 'Royal Presidential',
    type: 'presidential',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Private Pool', 'Butler Service', 'Kitchen', 'Multiple Bedrooms', 'Spa'],
    maxGuests: 10,
    description: 'The pinnacle of luxury with private spa and premium amenities'
  },
  {
    id: '9',
    name: 'Cozy Standard',
    type: 'standard',
    price: 80,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV'],
    maxGuests: 2,
    description: 'Budget-friendly standard room with all essentials'
  },
  {
    id: '10',
    name: 'Business Deluxe',
    type: 'deluxe',
    price: 300,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Work Desk', 'Business Center Access'],
    maxGuests: 2,
    description: 'Perfect for business travelers with dedicated workspace'
  },
  {
    id: '11',
    name: 'Family Suite',
    type: 'suite',
    price: 350,
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Connecting Rooms', 'Kitchen'],
    maxGuests: 6,
    description: 'Spacious family suite with connecting rooms'
  },
  {
    id: '12',
    name: 'Luxury Standard Plus',
    type: 'standard',
    price: 150,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
    amenities: ['Free WiFi', 'Air Conditioning', 'TV', 'Premium Bedding', 'Coffee Machine'],
    maxGuests: 2,
    description: 'Enhanced standard room with premium amenities'
  }
];

export const roomTypes = [
  { value: 'all', label: 'All Room Types' },
  { value: 'standard', label: 'Standard' },
  { value: 'deluxe', label: 'Deluxe' },
  { value: 'suite', label: 'Suite' },
  { value: 'presidential', label: 'Presidential' }
];