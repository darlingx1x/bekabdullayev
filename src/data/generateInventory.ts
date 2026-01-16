// Script to generate realistic inventory data
import type { PharmacyMedicine } from './types';
import data from './pharmacyData.json';

const { medicines, pharmacies } = data;

// Generate inventory: each medicine available in 60-80% of pharmacies
export function generateInventory(): PharmacyMedicine[] {
  const inventory: PharmacyMedicine[] = [];
  
  medicines.forEach((medicine) => {
    // Each medicine is available in 60-80% of pharmacies
    const availabilityRate = 0.6 + Math.random() * 0.2;
    const numPharmacies = Math.floor(pharmacies.length * availabilityRate);
    
    // Shuffle pharmacies and take first numPharmacies
    const shuffled = [...pharmacies].sort(() => Math.random() - 0.5);
    const selectedPharmacies = shuffled.slice(0, numPharmacies);
    
    selectedPharmacies.forEach((pharmacy) => {
      // Generate realistic price based on medicine category
      const basePrice = getBasePriceForCategory(medicine.category);
      const priceVariation = 0.8 + Math.random() * 0.4; // ±20% variation
      const price = Math.round(basePrice * priceVariation / 1000) * 1000; // Round to nearest 1000
      
      // 70% in stock, 30% out of stock
      const inStock = Math.random() < 0.7;
      
      inventory.push({
        medicineId: medicine.id,
        medicineName: medicine.name,
        medicineNameRu: medicine.nameRu,
        pharmacyId: pharmacy.id,
        pharmacyName: pharmacy.name,
        district: pharmacy.district,
        address: pharmacy.address,
        price,
        inStock,
        quantity: inStock ? Math.floor(Math.random() * 50) + 10 : 0,
      });
    });
  });
  
  return inventory;
}

function getBasePriceForCategory(category: string): number {
  const priceMap: Record<string, number> = {
    'Обезболивающие': 15000,
    'Противовоспалительные': 25000,
    'Антибиотики': 45000,
    'Желудочно-кишечные': 35000,
    'Противодиабетические': 55000,
    'Сердечно-сосудистые': 65000,
    'Антигистаминные': 20000,
    'Витамины': 30000,
    'Гормональные': 75000,
    'Респираторные': 28000,
  };
  
  return priceMap[category] || 25000;
}

// Pre-generate inventory for use in the app
export const inventory = generateInventory();
