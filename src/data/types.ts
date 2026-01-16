// Data model interfaces for the pharmacy finder application

export interface Medicine {
  id: string;
  name: string;
  nameRu: string;
  description?: string;
  manufacturer?: string;
  category: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  district: string;
  address: string;
  phone?: string;
  workingHours?: string;
}

export interface PharmacyMedicine {
  medicineId: string;
  medicineName: string;
  medicineNameRu: string;
  pharmacyId: string;
  pharmacyName: string;
  district: string;
  address: string;
  price: number;
  inStock: boolean;
  quantity?: number;
}

export interface PharmacyDataset {
  medicines: Medicine[];
  pharmacies: Pharmacy[];
  inventory: PharmacyMedicine[];
}
