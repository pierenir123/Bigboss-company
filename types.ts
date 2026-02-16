
export type TransactionStatus = 'pending' | 'completed' | 'rejected';
export type TransactionType = 'deposit' | 'withdrawal' | 'profit' | 'bonus' | 'purchase';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  timestamp: number;
  details?: string;
  payerPhone?: string;
  referenceId?: string; // ID y'ukuri yabonetse kuri SMS ya Mobile Money
}

export interface User {
  rcode: string;
  phoneNumber: string;
  password?: string;
  fullName?: string;
  bankAccount?: string;
  balance: number;
  invest: number;
  dailyProfit: number;
  totalProfit: number;
  daysRemaining: number;
  referralEarnings: number;
  mtn: string;
  airtel: string;
  welcomeBonusClaimed: boolean;
  productsBought: number;
  referralFrom: string | null;
  lastCheckIn?: number;
}

export interface Plan {
  id: string;
  amount: number;
  dailyProfit: number;
  duration: number;
  image: string;
  name: string;
}

export interface UsersMap {
  [key: string]: User;
}
