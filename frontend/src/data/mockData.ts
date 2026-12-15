import type { Transaction, KPIData, SalesData, BusinessInsight, PulseAlert } from '../types';

// Generate realistic sales data for the last 30 days
export const generateSalesData = (): SalesData[] => {
  const data: SalesData[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Create realistic patterns - higher sales on weekends, lower on Mondays
    const dayOfWeek = date.getDay();
    let baseRevenue = 15000;
    
    if (dayOfWeek === 0 || dayOfWeek === 6) baseRevenue = 25000; // Weekend
    if (dayOfWeek === 1) baseRevenue = 12000; // Monday
    if (dayOfWeek === 5) baseRevenue = 22000; // Friday
    
    // Add some randomness
    const variance = (Math.random() - 0.5) * 5000;
    const revenue = Math.max(8000, baseRevenue + variance);
    const transactions = Math.floor(revenue / 350) + Math.floor(Math.random() * 20);
    
    data.push({
      date: date.toISOString().split('T')[0],
      revenue: Math.round(revenue),
      transactions,
    });
  }
  
  return data;
};

export const salesData = generateSalesData();

// KPI Data
export const kpiData: KPIData[] = [
  {
    title: 'Total Sales',
    value: '₹5,42,890',
    change: 12.5,
    changeLabel: 'vs last period',
    icon: 'TrendingUp',
  },
  {
    title: 'Total Transactions',
    value: '1,547',
    change: 8.3,
    changeLabel: 'vs last period',
    icon: 'CreditCard',
  },
  {
    title: 'Average Transaction',
    value: '₹351',
    change: 3.8,
    changeLabel: 'vs last period',
    icon: 'IndianRupee',
  },
  {
    title: 'Sales Growth',
    value: '12.5%',
    change: 2.1,
    changeLabel: 'vs last month',
    icon: 'TrendingUp',
  },
];

// Recent Transactions
export const recentTransactions: Transaction[] = [
  {
    id: 'TXN001234567',
    date: '2026-12-15',
    time: '14:32',
    customerRef: 'CUST8901',
    paymentMethod: 'UPI',
    amount: 450,
    status: 'completed',
  },
  {
    id: 'TXN001234566',
    date: '2026-12-15',
    time: '14:28',
    customerRef: 'CUST8900',
    paymentMethod: 'Card',
    amount: 1250,
    status: 'completed',
  },
  {
    id: 'TXN001234565',
    date: '2026-12-15',
    time: '14:15',
    customerRef: 'CUST8899',
    paymentMethod: 'UPI',
    amount: 320,
    status: 'completed',
  },
  {
    id: 'TXN001234564',
    date: '2026-12-15',
    time: '14:08',
    customerRef: 'CUST8898',
    paymentMethod: 'Wallet',
    amount: 575,
    status: 'pending',
  },
  {
    id: 'TXN001234563',
    date: '2026-12-15',
    time: '13:52',
    customerRef: 'CUST8897',
    paymentMethod: 'UPI',
    amount: 890,
    status: 'completed',
  },
  {
    id: 'TXN001234562',
    date: '2026-12-15',
    time: '13:45',
    customerRef: 'CUST8896',
    paymentMethod: 'Card',
    amount: 2100,
    status: 'completed',
  },
  {
    id: 'TXN001234561',
    date: '2026-12-15',
    time: '13:30',
    customerRef: 'CUST8895',
    paymentMethod: 'UPI',
    amount: 165,
    status: 'failed',
  },
  {
    id: 'TXN001234560',
    date: '2026-12-15',
    time: '13:22',
    customerRef: 'CUST8894',
    paymentMethod: 'UPI',
    amount: 420,
    status: 'completed',
  },
];

// Business Insights
export const businessInsights: BusinessInsight[] = [
  {
    id: 'INS001',
    title: 'Sales Trending Up',
    description: 'Your sales have increased by 12.5% compared to the previous week. Great momentum!',
    type: 'positive',
    icon: 'TrendingUp',
  },
  {
    id: 'INS002',
    title: 'Peak Sales Day',
    description: 'Friday continues to be your strongest sales day with ₹22,000 average daily revenue.',
    type: 'neutral',
    icon: 'Calendar',
  },
  {
    id: 'INS003',
    title: 'Transaction Value Growing',
    description: 'Average transaction value increased to ₹351, up 3.8% from last period.',
    type: 'positive',
    icon: 'IndianRupee',
  },
];

// Vyapaar Pulse Alerts
export const pulseAlerts: PulseAlert[] = [
  {
    id: 'PULSE001',
    title: 'Weekend Sales Spike',
    description: 'Sales typically increase by 40% during weekends',
    metric: '₹25,000',
    change: '+40%',
    action: 'Ensure adequate inventory for this weekend',
    severity: 'info',
  },
  {
    id: 'PULSE002',
    title: 'UPI Preference Rising',
    description: '68% of customers now prefer UPI payments',
    metric: '1,052 UPI',
    change: '+15%',
    action: 'Promote UPI for faster checkouts',
    severity: 'success',
  },
  {
    id: 'PULSE003',
    title: 'Morning Sales Opportunity',
    description: 'Sales drop 25% during 10-11 AM slot',
    metric: '₹3,200',
    change: '-25%',
    action: 'Consider morning promotions',
    severity: 'warning',
  },
];
