export interface AccountResponse {
  id: string;
  name: string;
  originalBalance: number;
  balance: number;
  currencyCode: string;
  accountType: string;
}