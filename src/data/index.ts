// Main data export file
import pharmacyDataJson from './pharmacyData.json';
import { inventory } from './generateInventory';
import type { PharmacyDataset } from './types';

export const pharmacyData: PharmacyDataset = {
  medicines: pharmacyDataJson.medicines,
  pharmacies: pharmacyDataJson.pharmacies,
  inventory: inventory,
};

export * from './types';
