'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { DatePicker } from './DatePicker';
import { useHotelSearchParams } from '@/hooks/useSearchParams';
import { roomTypes } from '@/lib/dummy-data';
import { motion } from 'framer-motion';
import { Users, DollarSign, Calendar, MapPin } from 'lucide-react';

export function SearchFilters() {
  const { filters, updateFilters } = useHotelSearchParams();

  const handleCheckInChange = (date: Date | undefined) => {
    updateFilters({ checkIn: date || null });
  };

  const handleCheckOutChange = (date: Date | undefined) => {
    updateFilters({ checkOut: date || null });
  };

  const handleGuestsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const guests = parseInt(e.target.value) || 1;
    updateFilters({ guests: Math.max(1, guests) });
  };

  const handleRoomTypeChange = (room: string) => {
    updateFilters({ room });
  };

  const handlePriceRangeChange = (values: number[]) => {
    updateFilters({ minPrice: values[0], maxPrice: values[1] });
  };

  const isCheckOutDisabled = (date: Date) => {
    if (!filters.checkIn) return false;
    return date <= filters.checkIn;
  };

  const isCheckInDisabled = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-center flex items-center justify-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Search Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Date Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                Check-in Date
              </label>
              <DatePicker
                date={filters.checkIn}
                onDateChange={handleCheckInChange}
                placeholder="Select check-in date"
                disabled={isCheckInDisabled}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                Check-out Date
              </label>
              <DatePicker
                date={filters.checkOut}
                onDateChange={handleCheckOutChange}
                placeholder="Select check-out date"
                disabled={isCheckOutDisabled}
              />
            </div>
          </div>

          {/* Guests and Room Type */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                Number of Guests
              </label>
              <Input
                type="number"
                min="1"
                max="10"
                value={filters.guests}
                onChange={handleGuestsChange}
                className="w-full h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Room Type</label>
              <Select value={filters.room} onValueChange={handleRoomTypeChange}>
                <SelectTrigger className="h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500">
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  {roomTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-4">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-blue-600" />
              Price Range
            </label>
            <div className="px-2">
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-blue-600">${filters.minPrice}</span>
                <span className="text-sm text-gray-500">to</span>
                <span className="text-lg font-bold text-blue-600">${filters.maxPrice}</span>
              </div>
              <Slider
                value={[filters.minPrice, filters.maxPrice]}
                onValueChange={handlePriceRangeChange}
                max={2000}
                min={0}
                step={50}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>$0</span>
                <span>$2000</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}