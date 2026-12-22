export interface Currency {
  code: string;
  name: string;
  symbol: string;
  precision: number;
  country: string[];
  isActive: boolean;
  id: string;
}