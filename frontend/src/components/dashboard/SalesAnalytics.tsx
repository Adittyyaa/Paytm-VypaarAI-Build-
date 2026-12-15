import React, { useState } from 'react';
import { SalesChart } from '../charts/SalesChart';
import type { SalesData, ChartPeriod } from '../../types';

interface SalesAnalyticsProps {
  data: SalesData[];
}

export const SalesAnalytics: React.FC<SalesAnalyticsProps> = ({ data }) => {
  const [chartType, setChartType] = useState<'revenue' | 'transactions'>('revenue');
  const [period, setPeriod] = useState<ChartPeriod>('daily');

  // Calculate totals
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const totalTransactions = data.reduce((sum, item) => sum + item.transactions, 0);

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Sales Analytics</h3>
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mt-1">Track your revenue and transaction trends</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Period Toggle */}
          <div className="flex items-center bg-paytm-light-bg dark:bg-dark-bg rounded-lg p-1">
            {(['daily', 'weekly', 'monthly'] as ChartPeriod[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  period === p
                    ? 'bg-white dark:bg-dark-surface text-paytm-navy dark:text-dark-text shadow-sm'
                    : 'text-paytm-text/60 dark:text-dark-text-secondary hover:text-paytm-navy dark:hover:text-dark-text'
                }`}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          {/* Chart Type Toggle */}
          <div className="flex items-center bg-paytm-light-bg dark:bg-dark-bg rounded-lg p-1">
            <button
              onClick={() => setChartType('revenue')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                chartType === 'revenue'
                  ? 'bg-white dark:bg-dark-surface text-paytm-navy dark:text-dark-text shadow-sm'
                  : 'text-paytm-text/60 dark:text-dark-text-secondary hover:text-paytm-navy dark:hover:text-dark-text'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setChartType('transactions')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                chartType === 'transactions'
                  ? 'bg-white dark:bg-dark-surface text-paytm-navy dark:text-dark-text shadow-sm'
                  : 'text-paytm-text/60 dark:text-dark-text-secondary hover:text-paytm-navy dark:hover:text-dark-text'
              }`}
            >
              Transactions
            </button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-paytm-light-bg dark:bg-dark-bg rounded-lg p-4">
          <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">Total Revenue</p>
          <p className="text-xl font-bold text-paytm-navy dark:text-dark-text">₹{totalRevenue.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-paytm-light-bg dark:bg-dark-bg rounded-lg p-4">
          <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">Total Transactions</p>
          <p className="text-xl font-bold text-paytm-navy dark:text-dark-text">{totalTransactions.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Chart */}
      <SalesChart data={data} type={chartType} />
    </div>
  );
};
