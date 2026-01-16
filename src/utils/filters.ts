// Utility functions for filtering pharmacy data
import type { PharmacyMedicine } from '../data/types';

/**
 * Filter medicines by search query (case-insensitive, partial match)
 * @param medicines - Array of pharmacy medicines
 * @param query - Search query string
 * @returns Filtered array of medicines
 */
export function filterBySearch(
  medicines: PharmacyMedicine[],
  query: string
): PharmacyMedicine[] {
  if (!query.trim()) {
    return medicines;
  }
  
  const lowerQuery = query.toLowerCase().trim();
  
  return medicines.filter((medicine) => {
    const nameMatch = medicine.medicineName.toLowerCase().includes(lowerQuery);
    const nameRuMatch = medicine.medicineNameRu.toLowerCase().includes(lowerQuery);
    return nameMatch || nameRuMatch;
  });
}

/**
 * Filter medicines by district
 * @param medicines - Array of pharmacy medicines
 * @param district - District name (null for all districts)
 * @returns Filtered array of medicines
 */
export function filterByDistrict(
  medicines: PharmacyMedicine[],
  district: string | null
): PharmacyMedicine[] {
  if (!district) {
    return medicines;
  }
  
  return medicines.filter((medicine) => medicine.district === district);
}

/**
 * Filter medicines by price range
 * @param medicines - Array of pharmacy medicines
 * @param priceRange - [min, max] price range
 * @returns Filtered array of medicines
 */
export function filterByPriceRange(
  medicines: PharmacyMedicine[],
  priceRange: [number, number]
): PharmacyMedicine[] {
  const [min, max] = priceRange;
  
  return medicines.filter((medicine) => {
    return medicine.price >= min && medicine.price <= max;
  });
}

/**
 * Apply all filters to medicines
 * @param medicines - Array of pharmacy medicines
 * @param searchQuery - Search query string
 * @param district - District filter (null for all)
 * @param priceRange - Price range filter
 * @returns Filtered and sorted array of medicines
 */
export function applyAllFilters(
  medicines: PharmacyMedicine[],
  searchQuery: string,
  district: string | null,
  priceRange: [number, number]
): PharmacyMedicine[] {
  let filtered = medicines;
  
  // Apply search filter
  filtered = filterBySearch(filtered, searchQuery);
  
  // Apply district filter
  filtered = filterByDistrict(filtered, district);
  
  // Apply price range filter
  filtered = filterByPriceRange(filtered, priceRange);
  
  // Sort by price (ascending)
  filtered = [...filtered].sort((a, b) => a.price - b.price);
  
  return filtered;
}

/**
 * Find the lowest price for a specific medicine across all results
 * @param medicines - Array of pharmacy medicines
 * @param medicineId - Medicine ID to check
 * @returns Lowest price for the medicine
 */
export function findLowestPrice(
  medicines: PharmacyMedicine[],
  medicineId: string
): number {
  const medicinePrices = medicines
    .filter((m) => m.medicineId === medicineId)
    .map((m) => m.price);
  
  if (medicinePrices.length === 0) {
    return 0;
  }
  
  return Math.min(...medicinePrices);
}

/**
 * Check if a pharmacy medicine has the lowest price for that medicine
 * @param medicine - Pharmacy medicine to check
 * @param allMedicines - All pharmacy medicines
 * @returns True if this is the lowest price
 */
export function isLowestPrice(
  medicine: PharmacyMedicine,
  allMedicines: PharmacyMedicine[]
): boolean {
  const lowestPrice = findLowestPrice(allMedicines, medicine.medicineId);
  return medicine.price === lowestPrice;
}

/**
 * Get unique districts from pharmacy medicines
 * @param medicines - Array of pharmacy medicines
 * @returns Sorted array of unique district names
 */
export function getUniqueDistricts(medicines: PharmacyMedicine[]): string[] {
  const districts = new Set(medicines.map((m) => m.district));
  return Array.from(districts).sort();
}

/**
 * Get price range from pharmacy medicines
 * @param medicines - Array of pharmacy medicines
 * @returns [min, max] price range
 */
export function getPriceRange(medicines: PharmacyMedicine[]): [number, number] {
  if (medicines.length === 0) {
    return [0, 1000000];
  }
  
  const prices = medicines.map((m) => m.price);
  return [Math.min(...prices), Math.max(...prices)];
}
