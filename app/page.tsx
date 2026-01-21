import { Suspense } from 'react';
import { SearchFilters } from '@/components/SearchFilters';
import { RoomResults } from '@/components/RoomResults';

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              Luxury Hotel Booking
            </h1>
            <p className="text-gray-600 text-lg">
              Find and book your perfect stay with our premium accommodations
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col xl:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="xl:w-80 flex-shrink-0">
            <div className="sticky top-32">
              <Suspense fallback={<LoadingSpinner />}>
                <SearchFilters />
              </Suspense>
            </div>
          </div>
          
          {/* Results */}
          <div className="flex-1 min-w-0">
            <Suspense fallback={<LoadingSpinner />}>
              <RoomResults />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}