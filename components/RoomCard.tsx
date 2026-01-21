'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Room } from '@/types/hotel';
import { motion } from 'framer-motion';
import { Users, Star, Wifi, Car, Coffee, MapPin } from 'lucide-react';
import Image from 'next/image';

interface RoomCardProps {
  room: Room;
  index: number;
}

export function RoomCard({ room, index }: RoomCardProps) {
  const getAmenityIcon = (amenity: string) => {
    if (amenity.toLowerCase().includes('wifi')) return <Wifi className="h-3 w-3" />;
    if (amenity.toLowerCase().includes('coffee')) return <Coffee className="h-3 w-3" />;
    if (amenity.toLowerCase().includes('parking')) return <Car className="h-3 w-3" />;
    return <Star className="h-3 w-3" />;
  };

  const getRoomTypeColor = (type: string) => {
    switch (type) {
      case 'standard': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'deluxe': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'suite': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'presidential': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white/95 backdrop-blur-sm group">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={room.image}
            alt={room.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute top-3 right-3">
            <Badge className={`${getRoomTypeColor(room.type)} font-semibold border`}>
              {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
            </Badge>
          </div>
          <div className="absolute bottom-3 left-3">
            <div className="flex items-center gap-1 text-white text-sm bg-black/30 backdrop-blur-sm rounded-full px-2 py-1">
              <MapPin className="h-3 w-3" />
              <span>Premium Location</span>
            </div>
          </div>
        </div>
        
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start gap-3">
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-900 leading-tight">{room.name}</h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{room.description}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ${room.price}
              </div>
              <div className="text-xs text-gray-500">per night</div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col pt-0">
          <div className="flex items-center gap-2 mb-4 p-2 bg-gray-50 rounded-lg">
            <Users className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Up to {room.maxGuests} guests</span>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mb-6">
            {room.amenities.slice(0, 3).map((amenity, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs flex items-center gap-1 bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
                {getAmenityIcon(amenity)}
                {amenity}
              </Badge>
            ))}
            {room.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs text-gray-600 border-gray-300">
                +{room.amenities.length - 3} more
              </Badge>
            )}
          </div>
          
          <div className="mt-auto">
            <Button className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              Book Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}