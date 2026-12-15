export interface Transaction {
  id: string;
  date: string;
  time: string;
  customerRef: string;
  paymentMethod: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
}

export interface KPIData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
}

export interface SalesData {
  date: string;
  revenue: number;
  transactions: number;
}

export interface BusinessInsight {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'neutral' | 'negative';
  icon: string;
}

export interface PulseAlert {
  id: string;
  title: string;
  description: string;
  metric: string;
  change: string;
  action: string;
  severity: 'info' | 'warning' | 'success';
}

export type DateRange = '7d' | '30d' | '90d';
export type ChartPeriod = 'daily' | 'weekly' | 'monthly';
