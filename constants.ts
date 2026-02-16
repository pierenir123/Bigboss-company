
import { Plan, UsersMap } from './types';

export const PLANS: Plan[] = [
  { 
    id: 'p1',
    name: 'Toyota RAV4 VIP',
    amount: 10000, 
    dailyProfit: 2500, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p2',
    name: 'Mercedes G-Class',
    amount: 20000, 
    dailyProfit: 5500, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p3',
    name: 'BMW M4 Competition',
    amount: 40000, 
    dailyProfit: 12000, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p4',
    name: 'Range Rover Sport',
    amount: 75000, 
    dailyProfit: 23000, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p5',
    name: 'Lamborghini Urus',
    amount: 150000, 
    dailyProfit: 45000, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p6',
    name: 'Porsche 911 Turbo',
    amount: 300000, 
    dailyProfit: 95000, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p7',
    name: 'Ferrari SF90 Stradale',
    amount: 500000, 
    dailyProfit: 175000, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=400' 
  },
  { 
    id: 'p8',
    name: 'Bugatti Chiron Sport',
    amount: 1000000, 
    dailyProfit: 400000, 
    duration: 60,
    image: 'https://images.unsplash.com/photo-1517524008410-d4484e913a2c?auto=format&fit=crop&q=80&w=400' 
  },
];

export const INITIAL_USERS: UsersMap = {
  '0780000001': {
    rcode: 'BOSS1',
    phoneNumber: '0780000001',
    password: '12345',
    fullName: 'Big Boss Admin',
    balance: 50000,
    invest: 10000,
    dailyProfit: 2500,
    totalProfit: 0,
    daysRemaining: 60,
    referralEarnings: 0,
    mtn: '0790397631',
    airtel: '0729894557',
    welcomeBonusClaimed: true,
    productsBought: 1,
    referralFrom: null
  }
};

export const WITHDRAWAL_FEE_PERCENT = 0.15;
export const WELCOME_BONUS = 1100;
export const CHECKIN_BONUS = 150;
export const SIMULATION_DAY_DURATION_MS = 15000;
