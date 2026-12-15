import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import type { Transaction } from '../../types';
import { Badge } from '../common/Badge';

interface TransactionTableProps {
  transactions: Transaction[];
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.customerRef.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || txn.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'neutral';
    }
  };

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border">
      {/* Header */}
      <div className="p-6 border-b border-paytm-border dark:border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Recent Transactions</h3>
            <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mt-1">Monitor your latest payment activities</p>
          </div>
          <button className="text-sm text-paytm-blue hover:text-paytm-secondary-blue dark:hover:text-paytm-blue/80 font-medium">
            View All →
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-paytm-text/40 dark:text-dark-text-secondary" />
            <input
              type="text"
              placeholder="Search by ID or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-dark-bg border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue text-sm text-paytm-text dark:text-dark-text placeholder:text-paytm-text/40 dark:placeholder:text-dark-text-secondary"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-10 py-2 border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue text-sm appearance-none bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
            <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-paytm-text/40 dark:text-dark-text-secondary" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-paytm-light-bg dark:bg-dark-bg">
              <th className="text-left text-xs font-semibold text-paytm-text/60 dark:text-dark-text-secondary px-6 py-3">Transaction ID</th>
              <th className="text-left text-xs font-semibold text-paytm-text/60 dark:text-dark-text-secondary px-6 py-3">Date & Time</th>
              <th className="text-left text-xs font-semibold text-paytm-text/60 dark:text-dark-text-secondary px-6 py-3">Customer</th>
              <th className="text-left text-xs font-semibold text-paytm-text/60 dark:text-dark-text-secondary px-6 py-3">Payment Method</th>
              <th className="text-right text-xs font-semibold text-paytm-text/60 dark:text-dark-text-secondary px-6 py-3">Amount</th>
              <th className="text-center text-xs font-semibold text-paytm-text/60 dark:text-dark-text-secondary px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((txn) => (
              <tr key={txn.id} className="border-b border-paytm-border dark:border-dark-border hover:bg-paytm-light-bg/50 dark:hover:bg-dark-bg/50 transition-colors">
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-paytm-navy dark:text-dark-text">{txn.id}</span>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm text-paytm-text dark:text-dark-text">{txn.date}</p>
                    <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary">{txn.time}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-paytm-text dark:text-dark-text">{txn.customerRef}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-paytm-text dark:text-dark-text">{txn.paymentMethod}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-semibold text-paytm-navy dark:text-dark-text">₹{txn.amount}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <Badge variant={getStatusVariant(txn.status)}>
                    {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTransactions.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">No transactions found</p>
        </div>
      )}
    </div>
  );
};
