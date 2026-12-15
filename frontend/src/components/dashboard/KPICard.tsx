import React from 'react';
import { TrendingUp, TrendingDown, CreditCard, IndianRupee } from 'lucide-react';
import type { KPIData } from '../../types';

interface KPICardProps {
  data: KPIData;
}

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={24} />,
  CreditCard: <CreditCard size={24} />,
  IndianRupee: <IndianRupee size={24} />,
};

export const KPICard: React.FC<KPICardProps> = ({ data }) => {
  const isPositive = data.change > 0;

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-paytm-light-bg dark:bg-dark-bg rounded-lg text-paytm-blue dark:text-paytm-blue">
          {iconMap[data.icon] || <TrendingUp size={24} />}
        </div>
        <div className={`flex items-center text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
          {Math.abs(data.change)}%
        </div>
      </div>

      <div>
        <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">{data.title}</p>
        <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text mb-1">{data.value}</p>
        <p className="text-xs text-paytm-text/50 dark:text-dark-text-secondary/70">{data.changeLabel}</p>
      </div>
    </div>
  );
};
