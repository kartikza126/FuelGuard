export type ServiceLog = {
  id: string;
  date: Date;
  service: string;
  cost: number;
  notes?: string;
};

export type FuelLog = {
  id: string;
  date: Date;
  fuelType: string;
  cost: number;
  liters?: number;
  notes?: string;
};
