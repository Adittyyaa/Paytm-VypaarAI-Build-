import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { FileText, Download, Calendar, TrendingUp, Users, IndianRupee } from 'lucide-react';
import { Button } from '../components/common/Button';

interface Report {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  type: string;
  lastGenerated: string;
}

const reports: Report[] = [
  {
    id: '1',
    title: 'Monthly Sales Report',
    description: 'Comprehensive monthly sales analysis with trends and comparisons',
    icon: <TrendingUp size={24} className="text-paytm-blue" />,
    type: 'PDF',
    lastGenerated: '2026-12-01',
  },
  {
    id: '2',
    title: 'Transaction Summary',
    description: 'Detailed breakdown of all transactions by payment method and status',
    icon: <FileText size={24} className="text-paytm-blue" />,
    type: 'Excel',
    lastGenerated: '2026-12-15',
  },
  {
    id: '3',
    title: 'Customer Analytics',
    description: 'Customer behavior patterns, frequency, and average transaction value',
    icon: <Users size={24} className="text-paytm-blue" />,
    type: 'PDF',
    lastGenerated: '2026-12-10',
  },
  {
    id: '4',
    title: 'Revenue Forecast',
    description: 'AI-powered revenue projections for next 30 days',
    icon: <Calendar size={24} className="text-paytm-blue" />,
    type: 'PDF',
    lastGenerated: '2026-12-14',
  },
  {
    id: '5',
    title: 'Payment Method Analysis',
    description: 'Breakdown of payment preferences and transaction success rates',
    icon: <IndianRupee size={24} className="text-paytm-blue" />,
    type: 'Excel',
    lastGenerated: '2026-12-12',
  },
  {
    id: '6',
    title: 'Weekly Performance',
    description: 'Week-over-week performance metrics and KPI tracking',
    icon: <TrendingUp size={24} className="text-paytm-blue" />,
    type: 'PDF',
    lastGenerated: '2026-12-13',
  },
];

export const Reports: React.FC = () => {
  return (
    <MainLayout title="Reports" subtitle="Generate and download business reports">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Total Reports</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">{reports.length}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">This Month</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">12</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Scheduled</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">3</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Downloaded</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">24</p>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <div key={report.id} className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-paytm-light-bg dark:bg-dark-bg rounded-lg">
                {report.icon}
              </div>
              <span className="text-xs px-2 py-1 bg-paytm-light-bg dark:bg-dark-bg text-paytm-blue rounded-full font-medium">
                {report.type}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text mb-2">{report.title}</h3>
            <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary mb-4">{report.description}</p>

            <div className="flex items-center justify-between pt-4 border-t border-paytm-border dark:border-dark-border">
              <span className="text-xs text-paytm-text/50 dark:text-dark-text-secondary">
                Last: {new Date(report.lastGenerated).toLocaleDateString('en-IN')}
              </span>
              <Button variant="ghost" size="sm" icon={<Download size={14} />}>
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Report */}
      <div className="mt-6 bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
        <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text mb-4">Generate Custom Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Report Type</label>
            <select className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue">
              <option>Sales Analysis</option>
              <option>Transaction Report</option>
              <option>Customer Report</option>
              <option>Financial Summary</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Date Range</label>
            <select className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>Custom Range</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Format</label>
            <select className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue">
              <option>PDF</option>
              <option>Excel</option>
              <option>CSV</option>
            </select>
          </div>
        </div>
        <Button icon={<FileText size={16} />}>
          Generate Report
        </Button>
      </div>

      {/* Demo Note */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl">
        <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">
          <strong>Demo Mode:</strong> Report generation and download features are simulated. In production, 
          reports will be generated from your actual transaction data and can be downloaded in various formats.
        </p>
      </div>
    </MainLayout>
  );
};
