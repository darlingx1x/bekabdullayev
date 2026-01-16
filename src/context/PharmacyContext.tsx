import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { PharmacyMedicine } from '../data/types';
import { pharmacyData } from '../data';
import { applyAllFilters, getPriceRange } from '../utils/filters';

// State interface
interface PharmacyState {
  allInventory: PharmacyMedicine[];
  searchQuery: string;
  selectedDistrict: string | null;
  priceRange: [number, number];
  maxPrice: number;
  filteredResults: PharmacyMedicine[];
  isLoading: boolean;
}

// Context value interface
interface PharmacyContextValue extends PharmacyState {
  setSearchQuery: (query: string) => void;
  setSelectedDistrict: (district: string | null) => void;
  setPriceRange: (range: [number, number]) => void;
  clearFilters: () => void;
  availableDistricts: string[];
}

// Create context
const PharmacyContext = createContext<PharmacyContextValue | undefined>(undefined);

// Provider component
export function PharmacyProvider({ children }: { children: React.ReactNode }) {
  const [allInventory, setAllInventory] = useState<PharmacyMedicine[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Calculate max price from all inventory
  const maxPrice = useMemo(() => {
    if (allInventory.length === 0) return 1000000;
    const [, max] = getPriceRange(allInventory);
    return max;
  }, [allInventory]);
  
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);
  
  // Load data on mount
  useEffect(() => {
    setIsLoading(true);
    // Simulate async data loading
    setTimeout(() => {
      setAllInventory(pharmacyData.inventory);
      setIsLoading(false);
    }, 100);
  }, []);
  
  // Update price range when max price changes
  useEffect(() => {
    setPriceRange([0, maxPrice]);
  }, [maxPrice]);
  
  // Calculate filtered results
  const filteredResults = useMemo(() => {
    if (isLoading) return [];
    
    return applyAllFilters(
      allInventory,
      searchQuery,
      selectedDistrict,
      priceRange
    );
  }, [allInventory, searchQuery, selectedDistrict, priceRange, isLoading]);
  
  // Get available districts
  const availableDistricts = useMemo(() => {
    const districts = new Set(allInventory.map((item) => item.district));
    return Array.from(districts).sort();
  }, [allInventory]);
  
  // Clear all filters
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedDistrict(null);
    setPriceRange([0, maxPrice]);
  };
  
  const value: PharmacyContextValue = {
    allInventory,
    searchQuery,
    selectedDistrict,
    priceRange,
    maxPrice,
    filteredResults,
    isLoading,
    setSearchQuery,
    setSelectedDistrict,
    setPriceRange,
    clearFilters,
    availableDistricts,
  };
  
  return (
    <PharmacyContext.Provider value={value}>
      {children}
    </PharmacyContext.Provider>
  );
}

// Custom hook to use pharmacy context
export function usePharmacy() {
  const context = useContext(PharmacyContext);
  
  if (context === undefined) {
    throw new Error('usePharmacy must be used within a PharmacyProvider');
  }
  
  return context;
}
