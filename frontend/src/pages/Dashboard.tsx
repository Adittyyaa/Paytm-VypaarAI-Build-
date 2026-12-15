import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { KPICard } from '../components/dashboard/KPICard';
import { SalesAnalytics } from '../components/dashboard/SalesAnalytics';
import { TransactionTable } from '../components/dashboard/TransactionTable';
import { BusinessInsights } from '../components/dashboard/BusinessInsights';
import { VyapaarPulsePreview } from '../components/dashboard/VyapaarPulsePreview';
import { kpiData, salesData, recentTransactions, businessInsights, pulseAlerts } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const { dateRange } = useApp();
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  // Filter data based on date range
  const daysToShow = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
  const filteredSalesData = salesData.slice(-daysToShow);

  return (
    <MainLayout title="Dashboard" subtitle="Welcome back, Raj Sharma">
      {/* Greeting Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-paytm-navy dark:text-dark-text mb-2">
          {greeting}, Raj!
        </h1>
        <p className="text-paytm-text/70 dark:text-dark-text-secondary">
          Your business is performing well today. Here's your overview for the last {daysToShow} days.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} data={kpi} />
        ))}
      </div>

      {/* Sales Analytics */}
      <div className="mb-6">
        <SalesAnalytics data={filteredSalesData} />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Business Insights */}
        <div className="lg:col-span-2">
          <BusinessInsights insights={businessInsights} />
        </div>

        {/* Vyapaar Pulse Preview */}
        <div>
          <VyapaarPulsePreview alerts={pulseAlerts} />
        </div>
      </div>

      {/* Transactions Table */}
      <div>
        <TransactionTable transactions={recentTransactions} />
      </div>
    </MainLayout>
  );
};
