import { Filter, X } from 'lucide-react';
import { useState } from 'react';

interface FilterPanelProps {
  districts: string[];
  selectedDistrict: string | null;
  onDistrictChange: (district: string | null) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  maxPrice: number;
  onClearFilters: () => void;
}

export function FilterPanel({
  districts,
  selectedDistrict,
  onDistrictChange,
  priceRange,
  onPriceRangeChange,
  maxPrice,
  onClearFilters,
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const activeFilterCount = 
    (selectedDistrict ? 1 : 0) + 
    (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);
  
  const handlePriceChange = (index: 0 | 1, value: string) => {
    const numValue = parseInt(value) || 0;
    const newRange: [number, number] = [...priceRange] as [number, number];
    newRange[index] = numValue;
    onPriceRangeChange(newRange);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-lg font-semibold text-gray-800 hover:text-primary-600 transition-colors"
        >
          <Filter className="w-5 h-5" />
          Фильтры
          {activeFilterCount > 0 && (
            <span className="bg-primary-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>
        
        {activeFilterCount > 0 && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600 transition-colors"
          >
            <X className="w-4 h-4" />
            Очистить всё
          </button>
        )}
      </div>
      
      {isOpen && (
        <div className="space-y-4 pt-4 border-t border-gray-200">
          {/* District Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Район
            </label>
            <select
              value={selectedDistrict || ''}
              onChange={(e) => onDistrictChange(e.target.value || null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            >
              <option value="">Все районы</option>
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
          
          {/* Price Range Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Диапазон цен (сум)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => handlePriceChange(0, e.target.value)}
                placeholder="От"
                min={0}
                max={maxPrice}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
              <span className="text-gray-500">—</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => handlePriceChange(1, e.target.value)}
                placeholder="До"
                min={0}
                max={maxPrice}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
