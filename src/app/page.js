'use client';

import React, { useState } from 'react';
import { Box, Container, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import TopNav from '@/components/TopNav';
import SecondNav from '@/components/SecondNav';
// FilterBar is default export
import FilterBar from '@/components/FilterBar';
import ProductTable from '@/components/ProductTable';
import { dummyProducts } from '@/data/dummyData';

const theme = createTheme({
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
    h5: { fontWeight: 700, color: '#1a1a1a' },
    subtitle1: { fontWeight: 600, color: '#333' },
    body1: { fontSize: '0.9rem', color: '#555' },
    body2: { fontSize: '0.85rem' },
  },
  palette: {
    background: { default: '#f8f9fa' },
    primary: { main: '#0052cc' },
    text: { primary: '#2d2d2d', secondary: '#5f6368' },
  },
});

export default function Home() {
  const [filterType, setFilterType] = useState('all'); // 'all', 'certified', 'uncertified'

  // Filter Logic for Cards
  const displayedProducts = dummyProducts.filter(p => {
    if (filterType === 'certified') return p.certified;
    if (filterType === 'uncertified') return !p.certified;
    return true; // 'all'
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', pb: 4 }}>
        <TopNav />
        <SecondNav totalCount={dummyProducts.length} />

        <Box sx={{ p: 3 }}>
          <FilterBar
            products={dummyProducts}
            activeFilter={filterType}
            onFilterChange={setFilterType}
          />

          <Box sx={{ mt: 2 }}>
            <ProductTable products={displayedProducts} />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
