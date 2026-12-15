import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { User, Bell, Lock, CreditCard, Globe, Smartphone, Mail, Save } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    sales: true,
    alerts: true,
    reports: false,
  });

  return (
    <MainLayout title="Settings" subtitle="Manage your account and preferences">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Settings */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-3 mb-6">
            <User size={20} className="text-paytm-blue" />
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Profile Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Business Name</label>
              <input
                type="text"
                defaultValue="Sharma General Store"
                className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Owner Name</label>
              <input
                type="text"
                defaultValue="Raj Sharma"
                className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Email</label>
              <input
                type="email"
                defaultValue="raj.sharma@example.com"
                className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Phone</label>
              <input
                type="tel"
                defaultValue="+91 98765 43210"
                className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Business Address</label>
            <textarea
              rows={3}
              defaultValue="Shop 12, Main Market, Sector 15, New Delhi - 110001"
              className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue"
            />
          </div>

          <Button className="mt-4" icon={<Save size={16} />}>
            Save Changes
          </Button>
        </div>

        {/* Notification Settings */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Bell size={20} className="text-paytm-blue" />
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Notification Preferences</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-paytm-light-bg dark:bg-dark-bg rounded-lg">
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-paytm-text/60 dark:text-dark-text-secondary" />
                <div>
                  <p className="font-medium text-paytm-navy dark:text-dark-text">Email Notifications</p>
                  <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Receive updates via email</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-dark-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-paytm-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-paytm-blue"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-paytm-light-bg dark:bg-dark-bg rounded-lg">
              <div className="flex items-center space-x-3">
                <Smartphone size={20} className="text-paytm-text/60 dark:text-dark-text-secondary" />
                <div>
                  <p className="font-medium text-paytm-navy dark:text-dark-text">SMS Notifications</p>
                  <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Receive updates via SMS</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.sms}
                  onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-dark-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-paytm-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-paytm-blue"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-paytm-light-bg dark:bg-dark-bg rounded-lg">
              <div className="flex items-center space-x-3">
                <Bell size={20} className="text-paytm-text/60 dark:text-dark-text-secondary" />
                <div>
                  <p className="font-medium text-paytm-navy dark:text-dark-text">Push Notifications</p>
                  <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Browser push notifications</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-dark-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-paytm-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-paytm-blue"></div>
              </label>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-paytm-border dark:border-dark-border">
            <p className="text-sm font-medium text-paytm-navy dark:text-dark-text mb-4">Notification Types</p>
            <div className="space-y-3">
              {[
                { key: 'sales', label: 'Daily Sales Summary' },
                { key: 'alerts', label: 'Vyapaar Pulse Alerts' },
                { key: 'reports', label: 'Weekly Reports' },
              ].map((item) => (
                <label key={item.key} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={notifications[item.key as keyof typeof notifications]}
                    onChange={(e) => setNotifications({ ...notifications, [item.key]: e.target.checked })}
                    className="w-4 h-4 text-paytm-blue bg-gray-100 dark:bg-dark-bg border-gray-300 dark:border-dark-border rounded focus:ring-paytm-blue/20"
                  />
                  <span className="text-sm text-paytm-text dark:text-dark-text">{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Lock size={20} className="text-paytm-blue" />
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Security</h3>
          </div>

          <div className="space-y-4">
            <Button variant="secondary" className="w-full justify-start">
              Change Password
            </Button>
            <Button variant="secondary" className="w-full justify-start">
              Enable Two-Factor Authentication
            </Button>
            <Button variant="secondary" className="w-full justify-start">
              View Login History
            </Button>
          </div>
        </div>

        {/* Language & Region */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Globe size={20} className="text-paytm-blue" />
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Language & Region</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Language</label>
              <select className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue">
                <option>English</option>
                <option>हिंदी (Hindi)</option>
                <option>Hinglish</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-paytm-text dark:text-dark-text mb-2">Timezone</label>
              <select className="w-full px-4 py-2 bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-paytm-blue/20 focus:border-paytm-blue">
                <option>IST (India Standard Time)</option>
                <option>GMT</option>
                <option>PST</option>
              </select>
            </div>
          </div>
        </div>

        {/* Payment Settings */}
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-3 mb-6">
            <CreditCard size={20} className="text-paytm-blue" />
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Payment Methods</h3>
          </div>

          <div className="space-y-3">
            <div className="p-4 border border-paytm-border dark:border-dark-border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                    UPI
                  </div>
                  <div>
                    <p className="font-medium text-paytm-navy dark:text-dark-text">raj@paytm</p>
                    <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary">Primary</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">Edit</Button>
              </div>
            </div>

            <Button variant="secondary" className="w-full">
              + Add Payment Method
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
