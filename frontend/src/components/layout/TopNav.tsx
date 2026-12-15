import React, { useState } from 'react';
import { Bell, ChevronDown, Calendar } from 'lucide-react';
import type { DateRange } from '../../types';

interface TopNavProps {
  title: string;
  subtitle?: string;
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ title, subtitle, dateRange, onDateRangeChange }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const dateRangeLabels: Record<DateRange, string> = {
    '7d': 'Last 7 days',
    '30d': 'Last 30 days',
    '90d': 'Last 90 days',
  };

  return (
    <header className="bg-white dark:bg-dark-surface border-b border-paytm-border dark:border-dark-border h-16 fixed top-0 left-64 right-0 z-10">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Page Title */}
        <div>
          <h2 className="text-xl font-semibold text-paytm-navy dark:text-dark-text">{title}</h2>
          {subtitle && <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">{subtitle}</p>}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Date Range Selector */}
          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-dark-bg border border-paytm-border dark:border-dark-border rounded-lg hover:bg-paytm-light-bg dark:hover:bg-dark-surface transition-colors"
            >
              <Calendar size={16} className="text-paytm-text dark:text-dark-text" />
              <span className="text-sm text-paytm-text dark:text-dark-text">{dateRangeLabels[dateRange]}</span>
              <ChevronDown size={16} className="text-paytm-text dark:text-dark-text" />
            </button>

            {showDatePicker && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-paytm-border dark:border-dark-border py-1 z-50">
                {(['7d', '30d', '90d'] as DateRange[]).map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      onDateRangeChange(range);
                      setShowDatePicker(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-paytm-light-bg dark:hover:bg-dark-bg ${
                      dateRange === range ? 'text-paytm-blue font-medium' : 'text-paytm-text dark:text-dark-text'
                    }`}
                  >
                    {dateRangeLabels[range]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-paytm-light-bg dark:hover:bg-dark-bg rounded-lg transition-colors relative"
            >
              <Bell size={20} className="text-paytm-text dark:text-dark-text" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-paytm-blue rounded-full"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-paytm-border dark:border-dark-border z-50">
                <div className="p-4 border-b border-paytm-border dark:border-dark-border">
                  <h3 className="font-semibold text-paytm-navy dark:text-dark-text">Notifications</h3>
                </div>
                <div className="p-4">
                  <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary text-center">No new notifications</p>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-3 hover:bg-paytm-light-bg dark:hover:bg-dark-bg px-3 py-2 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-paytm-blue rounded-full flex items-center justify-center text-white text-sm font-medium">
                RS
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-sm font-medium text-paytm-navy dark:text-dark-text">Raj Sharma</p>
                <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary">Merchant</p>
              </div>
              <ChevronDown size={16} className="text-paytm-text dark:text-dark-text" />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-paytm-border dark:border-dark-border py-1 z-50">
                <button className="w-full text-left px-4 py-2 text-sm text-paytm-text dark:text-dark-text hover:bg-paytm-light-bg dark:hover:bg-dark-bg">
                  Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-paytm-text dark:text-dark-text hover:bg-paytm-light-bg dark:hover:bg-dark-bg">
                  Settings
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-paytm-text dark:text-dark-text hover:bg-paytm-light-bg dark:hover:bg-dark-bg border-t border-paytm-border dark:border-dark-border">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
