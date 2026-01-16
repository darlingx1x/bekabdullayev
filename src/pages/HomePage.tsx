import { HeroSection } from '../components/HeroSection';
import { FilterPanel } from '../components/FilterPanel';
import { ResultsGrid } from '../components/ResultsGrid';
import { usePharmacy } from '../context/PharmacyContext';

export function HomePage() {
  const {
    filteredResults,
    isLoading,
    availableDistricts,
    selectedDistrict,
    setSelectedDistrict,
    priceRange,
    setPriceRange,
    maxPrice,
    clearFilters,
  } = usePharmacy();
  
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      
      <div className="container mx-auto px-4 py-8">
        <FilterPanel
          districts={availableDistricts}
          selectedDistrict={selectedDistrict}
          onDistrictChange={setSelectedDistrict}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          maxPrice={maxPrice}
          onClearFilters={clearFilters}
        />
        
        <ResultsGrid results={filteredResults} isLoading={isLoading} />
      </div>
    </div>
  );
}
