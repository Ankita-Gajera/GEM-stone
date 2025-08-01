import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format price with comma separators
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price);
}

// Format crypto price with specified decimal places
export function formatCrypto(amount: number, decimals: number = 2): string {
  return amount.toFixed(decimals);
}

// Generate a random price change percentage between -5% and +15%
export function randomPriceChange(): number {
  return (Math.random() * 20 - 5).toFixed(1) as unknown as number;
}

// Simulate gemstone certification ID based on blockchain hash
export function generateCertId(): string {
  const chars = '0123456789abcdef';
  let id = '0x';
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  id += '...';
  for (let i = 0; i < 4; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

// Format date to readable string
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

// Add days to a date and return the new date
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// Generate a chart data array for testing
export function generateChartData(days: number, startValue: number = 2000): Array<{date: string, value: number}> {
  const data = [];
  let currentValue = startValue;
  
  const today = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);
    
    // Volatility adds some realistic price movement
    const volatility = Math.random() * 0.06 - 0.03; // -3% to +3%
    currentValue = currentValue * (1 + volatility);
    
    // Ensure we don't go too low
    if (currentValue < startValue * 0.7) {
      currentValue = startValue * 0.7 + Math.random() * 100;
    }
    
    // Ensure we don't go too high
    if (currentValue > startValue * 1.5) {
      currentValue = startValue * 1.5 - Math.random() * 100;
    }
    
    data.push({
      date: formatDate(date),
      value: parseFloat(currentValue.toFixed(2))
    });
  }
  
  return data;
}
