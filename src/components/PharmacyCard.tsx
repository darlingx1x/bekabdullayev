import { MapPin, Package } from 'lucide-react';
import type { PharmacyMedicine } from '../data/types';
import { formatPrice } from '../utils/formatters';
import { memo } from 'react';

interface PharmacyCardProps {
  medicine: PharmacyMedicine;
  isLowestPrice: boolean;
}

export const PharmacyCard = memo(function PharmacyCard({ medicine, isLowestPrice }: PharmacyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-5 border border-gray-200">
      {/* Medicine Name */}
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {medicine.medicineNameRu}
      </h3>
      <p className="text-sm text-gray-500 mb-4">{medicine.medicineName}</p>
      
      {/* Pharmacy Name */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
          <Package className="w-4 h-4 text-primary-600" />
        </div>
        <span className="font-semibold text-gray-800">{medicine.pharmacyName}</span>
      </div>
      
      {/* Address */}
      <div className="flex items-start gap-2 mb-3 text-sm text-gray-600">
        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
        <div>
          <p className="font-medium text-gray-700">{medicine.district}</p>
          <p>{medicine.address}</p>
        </div>
      </div>
      
      {/* Price and Stock */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
        <div>
          <div className={`text-2xl font-bold ${isLowestPrice ? 'text-green-600' : 'text-gray-900'}`}>
            {formatPrice(medicine.price)}
          </div>
          {isLowestPrice && (
            <span className="inline-block mt-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
              Лучшая цена
            </span>
          )}
        </div>
        
        <div className="text-right">
          {medicine.inStock ? (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              В наличии
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-full">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              Нет в наличии
            </span>
          )}
          {medicine.quantity !== undefined && medicine.inStock && (
            <p className="text-xs text-gray-500 mt-1">
              Количество: {medicine.quantity}
            </p>
          )}
        </div>
      </div>
    </div>
  );
});
