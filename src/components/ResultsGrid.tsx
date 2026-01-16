import type { PharmacyMedicine } from '../data/types';
import { PharmacyCard } from './PharmacyCard';
import { isLowestPrice } from '../utils/filters';
import { Loader2, SearchX } from 'lucide-react';

interface ResultsGridProps {
  results: PharmacyMedicine[];
  isLoading: boolean;
}

export function ResultsGrid({ results, isLoading }: ResultsGridProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
      </div>
    );
  }
  
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <SearchX className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Результаты не найдены
        </h3>
        <p className="text-gray-500 max-w-md">
          Попробуйте изменить запрос или фильтры для поиска лекарств
        </p>
      </div>
    );
  }
  
  return (
    <div>
      <div className="mb-4 text-sm text-gray-600">
        Найдено результатов: <span className="font-semibold">{results.length}</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((medicine, index) => (
          <PharmacyCard
            key={`${medicine.pharmacyId}-${medicine.medicineId}-${index}`}
            medicine={medicine}
            isLowestPrice={isLowestPrice(medicine, results)}
          />
        ))}
      </div>
    </div>
  );
}
