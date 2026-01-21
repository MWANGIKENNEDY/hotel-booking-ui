'use client';

import { useMemo } from 'react';
import { RoomCard } from './RoomCard';
import { Pagination } from './Pagination';
import { useHotelSearchParams } from '@/hooks/useSearchParams';
import { dummyRooms } from '@/lib/dummy-data';
import { Room } from '@/types/hotel';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';

const ROOMS_PER_PAGE = 6;

export function RoomResults() {
  const { filters, updateFilters } = useHotelSearchParams();

  const filteredRooms = useMemo(() => {
    return dummyRooms.filter((room: Room) => {
      // Filter by room type
      if (filters.room && filters.room !== 'all' && room.type !== filters.room) {
        return false;
      }

      // Filter by price range
      if (room.price < filters.minPrice || room.price > filters.maxPrice) {
        return false;
      }

      // Filter by guest capacity
      if (room.maxGuests < filters.guests) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredRooms.length / ROOMS_PER_PAGE);
  const startIndex = (filters.page - 1) * ROOMS_PER_PAGE;
  const paginatedRooms = filteredRooms.slice(startIndex, startIndex + ROOMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    updateFilters({ page });
  };

  return (
    <div className="space-y-8">
      {/* Results Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-0"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Available Rooms
              </h2>
              <p className="text-gray-600">
                {filteredRooms.length} {filteredRooms.length === 1 ? 'room' : 'rooms'} found
              </p>
            </div>
          </div>
          {filteredRooms.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
              <Filter className="h-4 w-4" />
              <span>
                Showing {startIndex + 1}-{Math.min(startIndex + ROOMS_PER_PAGE, filteredRooms.length)} of {filteredRooms.length}
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Results Grid */}
      {paginatedRooms.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-16 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg"
        >
          <div className="text-8xl mb-6">🏨</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">No rooms found</h3>
          <p className="text-gray-600 text-lg max-w-md mx-auto">
            Try adjusting your search criteria to find available rooms that match your preferences.
          </p>
        </motion.div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {paginatedRooms.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>

          <Pagination
            currentPage={filters.page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}