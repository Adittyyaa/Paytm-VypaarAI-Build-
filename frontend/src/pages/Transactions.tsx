import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Search, Download } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import type { Transaction } from '../types';

// Extended mock data with more transactions
const generateTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const methods = ['UPI', 'Card', 'Wallet', 'Net Banking'];
  
  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(i / 3));
    
    transactions.push({
      id: `TXN${String(1234567 - i).padStart(9, '0')}`,
      date: date.toISOString().split('T')[0],
      time: `${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      customerRef: `CUST${String(8900 - i).padStart(4, '0')}`,
      paymentMethod: methods[Math.floor(Math.random() * methods.length)],
      amount: Math.floor(Math.random() * 2000) + 100,
      status: i % 15 === 0 ? 'failed' : i % 10 === 0 ? 'pending' : 'completed',
    });
  }
  
  return transactions;
};

export const Transactions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  const allTransactions = generateTransactions();

  const filteredTransactions = allTransactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.customerRef.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || txn.status === statusFilter;
    const matchesPayment = paymentFilter === 'all' || txn.paymentMethod === paymentFilter;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const getStatusVariant = (status: Transaction['status']) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'failed': return 'error';
      default: return 'neutral';
    }
  };

  const totalAmount = filteredTransactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <MainLayout title="Transactions" subtitle="View and manage all your payment transactions">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Total Transactions</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">{filteredTransactions.length}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Total Amount</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">₹{totalAmount.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Completed</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {filteredTransactions.filter(t => t.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Failed</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {filteredTransactions.filter(t => t.status === 'failed').length}
          </p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border">
        {/* Header */}
        <div className="p-6 border-b border-paytm-border dark:border-dark-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">All Transactions</h3>
            <Button variant="secondary" icon={<Download size={16} />}>
              Export
            </Button>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-paytm-text/40 dark:text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Search by ID or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue text-sm"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-10 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue text-sm appearance-none dark:bg-dark-bg"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>

            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="pl-10 pr-10 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue text-sm appearance-none dark:bg-dark-bg"
            >
              <option value="all">All Methods</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Wallet">Wallet</option>
              <option value="Net Banking">Net Banking</option>
            </select>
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
              {paginatedTransactions.map((txn) => (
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

        {/* Pagination */}
        <div className="p-6 border-t border-paytm-border dark:border-dark-border flex items-center justify-between">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} transactions
          </p>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-paytm-border dark:border-dark-border rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-paytm-light-bg dark:hover:bg-dark-bg text-paytm-text dark:text-dark-text"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    currentPage === page
                      ? 'bg-paytm-blue text-white'
                      : 'border border-paytm-border dark:border-dark-border hover:bg-paytm-light-bg dark:hover:bg-dark-bg text-paytm-text dark:text-dark-text'
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-paytm-border dark:border-dark-border rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-paytm-light-bg dark:hover:bg-dark-bg text-paytm-text dark:text-dark-text"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
