# Hotel Booking Search Page

A modern hotel booking search interface built with Next.js, featuring URL-controlled state management and responsive design.

## Features

### Search & Filters
- **Check-in/Check-out Dates**: Date picker with validation
- **Number of Guests**: Input field with min/max validation
- **Room Type**: Dropdown selector (Standard, Deluxe, Suite, Presidential)
- **Price Range**: Dual-handle slider ($0 - $2000)
- **Pagination**: Navigate through results

### URL State Management
- All search and filter state is controlled via URL search parameters
- Refresh preserves current state
- Pagination resets to page 1 when filters change
- Clean URLs with only non-default values

### Example URLs
```
/?checkIn=2026-01-20&checkOut=2026-01-23&guests=2&room=deluxe&minPrice=100&maxPrice=500&page=1
```

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Framer Motion** for animations
- **date-fns** for date handling

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   └── page.tsx              # Main page component
├── components/
│   ├── DatePicker.tsx        # Date selection component
│   ├── SearchFilters.tsx     # Filter sidebar
│   ├── RoomCard.tsx          # Individual room display
│   ├── RoomResults.tsx       # Results grid and pagination
│   └── Pagination.tsx        # Pagination controls
├── hooks/
│   └── useSearchParams.ts    # URL state management hook
├── lib/
│   └── dummy-data.ts         # Mock room data
└── types/
    └── hotel.ts              # TypeScript interfaces
```

## Key Features

### URL as Single Source of Truth
- All filter state is stored in URL search parameters
- Browser refresh maintains current search state
- Shareable URLs with exact search criteria

### Smart Pagination
- Automatically resets to page 1 when filters change
- Only shows pagination when needed
- Responsive pagination with ellipsis for large page counts

### Responsive Design
- Mobile-first approach
- Adaptive grid layouts
- Touch-friendly controls

### Smooth Animations
- Framer Motion for page transitions
- Hover effects on room cards
- Loading states and transitions

## Room Data

The application includes 12 dummy rooms across 4 categories:
- **Standard**: Budget-friendly options ($80-$150)
- **Deluxe**: Mid-range comfort ($200-$300)
- **Suite**: Luxury accommodations ($350-$600)
- **Presidential**: Ultimate luxury ($1200-$1500)

Each room includes:
- High-quality images
- Detailed amenities
- Guest capacity
- Pricing information
- Descriptive content