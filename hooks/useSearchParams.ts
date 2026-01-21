'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { SearchParams, SearchFilters } from '@/types/hotel';

const DEFAULT_FILTERS: SearchFilters = {
  checkIn: null,
  checkOut: null,
  guests: 2,
  room: 'all',
  minPrice: 0,
  maxPrice: 2000,
  page: 1
};

export function useHotelSearchParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const parseFilters = useCallback((): SearchFilters => {
    const checkInStr = searchParams.get('checkIn');
    const checkOutStr = searchParams.get('checkOut');
    
    return {
      checkIn: checkInStr ? new Date(checkInStr) : null,
      checkOut: checkOutStr ? new Date(checkOutStr) : null,
      guests: parseInt(searchParams.get('guests') || '2'),
      room: searchParams.get('room') || 'all',
      minPrice: parseInt(searchParams.get('minPrice') || '0'),
      maxPrice: parseInt(searchParams.get('maxPrice') || '2000'),
      page: parseInt(searchParams.get('page') || '1')
    };
  }, [searchParams]);

  const updateFilters = useCallback((updates: Partial<SearchFilters>) => {
    const current = parseFilters();
    const newFilters = { ...current, ...updates };
    
    // Reset page to 1 when filters change (except when only page is changing)
    if (Object.keys(updates).some(key => key !== 'page')) {
      newFilters.page = 1;
    }

    const params = new URLSearchParams();
    
    if (newFilters.checkIn) {
      params.set('checkIn', newFilters.checkIn.toISOString().split('T')[0]);
    }
    if (newFilters.checkOut) {
      params.set('checkOut', newFilters.checkOut.toISOString().split('T')[0]);
    }
    if (newFilters.guests !== DEFAULT_FILTERS.guests) {
      params.set('guests', newFilters.guests.toString());
    }
    if (newFilters.room && newFilters.room !== DEFAULT_FILTERS.room) {
      params.set('room', newFilters.room);
    }
    if (newFilters.minPrice !== DEFAULT_FILTERS.minPrice) {
      params.set('minPrice', newFilters.minPrice.toString());
    }
    if (newFilters.maxPrice !== DEFAULT_FILTERS.maxPrice) {
      params.set('maxPrice', newFilters.maxPrice.toString());
    }
    if (newFilters.page !== DEFAULT_FILTERS.page) {
      params.set('page', newFilters.page.toString());
    }

    router.push(`${pathname}?${params.toString()}`);
  }, [parseFilters, router, pathname]);

  return {
    filters: parseFilters(),
    updateFilters
  };
}