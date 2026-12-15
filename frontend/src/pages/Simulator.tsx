import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Calculator } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Simulator: React.FC = () => {
  const [avgTransaction, setAvgTransaction] = useState(351);
  const [dailyCustomers, setDailyCustomers] = useState(50);
  const [priceIncrease, setPriceIncrease] = useState(0);
  const [customerGrowth, setCustomerGrowth] = useState(0);

  // Calculations
  const currentDaily = avgTransaction * dailyCustomers;
  const currentMonthly = currentDaily * 30;
  
  const newAvgTransaction = avgTransaction * (1 + priceIncrease / 100);
  const newDailyCustomers = dailyCustomers * (1 + customerGrowth / 100);
  const projectedDaily = newAvgTransaction * newDailyCustomers;
  const projectedMonthly = projectedDaily * 30;
  
  const dailyChange = projectedDaily - currentDaily;
  const monthlyChange = projectedMonthly - currentMonthly;
  const percentChange = ((projectedMonthly - currentMonthly) / currentMonthly) * 100;

  const resetValues = () => {
    setAvgTransaction(351);
    setDailyCustomers(50);
    setPriceIncrease(0);
    setCustomerGrowth(0);
  };

  return (
    <MainLayout title="What-If Simulator" subtitle="Model business scenarios and forecast outcomes">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl p-6 mb-6 text-white">
          <div className="flex items-center space-x-3">
            <Calculator size={32} />
            <div>
              <h2 className="text-xl font-bold mb-1">Business Scenario Modeling</h2>
              <p className="text-white/80">Adjust parameters to see potential revenue impact</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Controls */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
              <h3 className="font-semibold text-paytm-navy dark:text-dark-text mb-4">Current Baseline</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">
                    Average Transaction Value
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="100"
                      max="1000"
                      value={avgTransaction}
                      onChange={(e) => setAvgTransaction(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-lg font-bold text-paytm-navy dark:text-dark-text w-24 text-right">
                      ₹{avgTransaction}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">
                    Daily Customers
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="10"
                      max="200"
                      value={dailyCustomers}
                      onChange={(e) => setDailyCustomers(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-lg font-bold text-paytm-navy dark:text-dark-text w-24 text-right">
                      {dailyCustomers}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
              <h3 className="font-semibold text-paytm-navy dark:text-dark-text mb-4">Scenario Adjustments</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">
                    Price Increase / Decrease (%)
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={priceIncrease}
                      onChange={(e) => setPriceIncrease(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className={`text-lg font-bold w-24 text-right ${
                      priceIncrease > 0 ? 'text-green-600 dark:text-green-400' : priceIncrease < 0 ? 'text-red-600 dark:text-red-400' : 'text-paytm-navy dark:text-dark-text'
                    }`}>
                      {priceIncrease > 0 ? '+' : ''}{priceIncrease}%
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">
                    Customer Growth (%)
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="-50"
                      max="100"
                      value={customerGrowth}
                      onChange={(e) => setCustomerGrowth(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className={`text-lg font-bold w-24 text-right ${
                      customerGrowth > 0 ? 'text-green-600 dark:text-green-400' : customerGrowth < 0 ? 'text-red-600 dark:text-red-400' : 'text-paytm-navy dark:text-dark-text'
                    }`}>
                      {customerGrowth > 0 ? '+' : ''}{customerGrowth}%
                    </span>
                  </div>
                </div>
              </div>

              <Button onClick={resetValues} variant="secondary" className="w-full mt-4">
                Reset to Current
              </Button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
              <h3 className="font-semibold text-paytm-navy dark:text-dark-text mb-4">Current Performance</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-dark-bg rounded-lg">
                  <span className="text-sm text-paytm-text dark:text-dark-text">Daily Revenue</span>
                  <span className="text-lg font-bold text-paytm-navy dark:text-dark-text">
                    ₹{Math.round(currentDaily).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-dark-bg rounded-lg">
                  <span className="text-sm text-paytm-text dark:text-dark-text">Monthly Revenue</span>
                  <span className="text-lg font-bold text-paytm-navy dark:text-dark-text">
                    ₹{Math.round(currentMonthly).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-paytm-blue to-paytm-secondary-blue rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-4">Projected Performance</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">New Avg Transaction</span>
                  <span className="text-lg font-bold">
                    ₹{Math.round(newAvgTransaction).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">New Daily Customers</span>
                  <span className="text-lg font-bold">
                    {Math.round(newDailyCustomers)}
                  </span>
                </div>
                <div className="h-px bg-white/20 my-3"></div>
                <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                  <span className="text-sm">Daily Revenue</span>
                  <span className="text-xl font-bold">
                    ₹{Math.round(projectedDaily).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                  <span className="text-sm">Monthly Revenue</span>
                  <span className="text-xl font-bold">
                    ₹{Math.round(projectedMonthly).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div className={`rounded-xl p-6 ${
              percentChange > 0 ? 'bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20' : 
              percentChange < 0 ? 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20' : 
              'bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border'
            }`}>
              <h3 className="font-semibold text-paytm-navy dark:text-dark-text mb-4">Impact Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-paytm-text dark:text-dark-text">Daily Change</span>
                  <span className={`text-lg font-bold ${
                    dailyChange > 0 ? 'text-green-600 dark:text-green-400' : dailyChange < 0 ? 'text-red-600 dark:text-red-400' : 'text-paytm-navy dark:text-dark-text'
                  }`}>
                    {dailyChange > 0 ? '+' : ''}₹{Math.round(dailyChange).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-paytm-text dark:text-dark-text">Monthly Change</span>
                  <span className={`text-lg font-bold ${
                    monthlyChange > 0 ? 'text-green-600 dark:text-green-400' : monthlyChange < 0 ? 'text-red-600 dark:text-red-400' : 'text-paytm-navy dark:text-dark-text'
                  }`}>
                    {monthlyChange > 0 ? '+' : ''}₹{Math.round(monthlyChange).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-dark-bg rounded-lg border border-dark-border/40">
                  <span className="text-sm font-medium text-paytm-navy dark:text-dark-text">Total Impact</span>
                  <span className={`text-2xl font-bold ${
                    percentChange > 0 ? 'text-green-600 dark:text-green-400' : percentChange < 0 ? 'text-red-600 dark:text-red-400' : 'text-paytm-navy dark:text-dark-text'
                  }`}>
                    {percentChange > 0 ? '+' : ''}{percentChange.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Note */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl">
          <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">
            <strong>Scenario Planning:</strong> Use this simulator to understand how different business decisions 
            could impact your revenue. Adjust prices, customer volume, and other factors to model various scenarios 
            before implementing changes in your actual business.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};
