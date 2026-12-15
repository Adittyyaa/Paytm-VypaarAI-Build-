import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Zap, AlertCircle, CheckCircle, Info, TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  description: string;
  metric: string;
  change: string;
  action: string;
  severity: 'info' | 'warning' | 'success' | 'critical';
  category: string;
  timestamp: string;
}

const alerts: Alert[] = [
  {
    id: '1',
    title: 'Unusual Sales Spike Detected',
    description: 'Sales have increased by 65% in the last 2 hours compared to the same time yesterday',
    metric: '₹8,500',
    change: '+65%',
    action: 'Ensure adequate inventory and staff availability',
    severity: 'success',
    category: 'Revenue',
    timestamp: '10 minutes ago',
  },
  {
    id: '2',
    title: 'Failed Transaction Rate Rising',
    description: 'Failed transaction rate has increased from 2% to 8% in the last hour',
    metric: '8%',
    change: '+6%',
    action: 'Check payment gateway status and customer experience',
    severity: 'critical',
    category: 'Payments',
    timestamp: '25 minutes ago',
  },
  {
    id: '3',
    title: 'Weekend Sales Pattern',
    description: 'Sales typically increase by 40% during weekends based on historical data',
    metric: '₹25,000',
    change: '+40%',
    action: 'Prepare extra inventory for this weekend',
    severity: 'info',
    category: 'Trends',
    timestamp: '1 hour ago',
  },
  {
    id: '4',
    title: 'Peak Hour Opportunity',
    description: 'Sales drop 30% during 10-11 AM. Historical data shows potential for growth',
    metric: '₹2,800',
    change: '-30%',
    action: 'Consider morning promotions or special offers',
    severity: 'warning',
    category: 'Opportunities',
    timestamp: '2 hours ago',
  },
  {
    id: '5',
    title: 'UPI Preference Increasing',
    description: '72% of customers now prefer UPI payments, up from 65% last week',
    metric: '72%',
    change: '+7%',
    action: 'Promote UPI for faster checkout experience',
    severity: 'success',
    category: 'Payment Methods',
    timestamp: '3 hours ago',
  },
  {
    id: '6',
    title: 'Average Transaction Value Growing',
    description: 'Average transaction value increased to ₹385, highest in 3 months',
    metric: '₹385',
    change: '+9.7%',
    action: 'Continue current merchandising strategy',
    severity: 'success',
    category: 'Revenue',
    timestamp: '5 hours ago',
  },
];

export const Pulse: React.FC = () => {
  const getSeverityIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle size={20} className="text-red-600 dark:text-red-400" />;
      case 'warning':
        return <AlertCircle size={20} className="text-amber-600" />;
      case 'success':
        return <CheckCircle size={20} className="text-green-600 dark:text-green-400" />;
      default:
        return <Info size={20} className="text-blue-600" />;
    }
  };

  const getSeverityStyle = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 border-red-200 dark:bg-red-500/10 dark:border-red-500/20';
      case 'warning':
        return 'bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20';
      case 'success':
        return 'bg-green-50 border-green-200 dark:bg-green-500/10 dark:border-green-500/20';
      default:
        return 'bg-blue-50 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20';
    }
  };

  const getSeverityBadge = (severity: Alert['severity']) => {
    const colors = {
      critical: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',
      warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
      success: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',
      info: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    };
    return colors[severity];
  };

  const criticalCount = alerts.filter(a => a.severity === 'critical').length;
  const warningCount = alerts.filter(a => a.severity === 'warning').length;
  const successCount = alerts.filter(a => a.severity === 'success').length;

  return (
    <MainLayout title="Vyapaar Pulse" subtitle="AI-powered early warning system for your business">
      {/* Header */}
      <div className="bg-gradient-to-r from-paytm-blue to-paytm-secondary-blue rounded-xl p-6 mb-6 text-white">
        <div className="flex items-center space-x-3 mb-3">
          <Zap size={32} />
          <div>
            <h2 className="text-2xl font-bold">Business Intelligence Hub</h2>
            <p className="text-white/80">Real-time alerts and proactive insights</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Total Alerts</p>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">{alerts.length}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Critical</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">{criticalCount}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Warnings</p>
          <p className="text-2xl font-bold text-amber-600">{warningCount}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-1">Opportunities</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{successCount}</p>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`bg-white dark:bg-dark-surface rounded-xl border dark:border-dark-border ${getSeverityStyle(alert.severity)} p-6 hover:shadow-md transition-shadow`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3 flex-1">
                <div className="mt-1">{getSeverityIcon(alert.severity)}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">{alert.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getSeverityBadge(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300">
                      {alert.category}
                    </span>
                  </div>
                  <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary mb-3">{alert.description}</p>
                  
                  <div className="flex items-center space-x-6 mb-3">
                    <div>
                      <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">Current Value</p>
                      <p className="text-lg font-bold text-paytm-navy dark:text-dark-text">{alert.metric}</p>
                    </div>
                    <div>
                      <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">Change</p>
                      <div className="flex items-center space-x-1">
                        {alert.change.startsWith('+') ? (
                          <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
                        ) : (
                          <TrendingDown size={16} className="text-red-600 dark:text-red-400" />
                        )}
                        <p className={`text-lg font-bold ${alert.change.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {alert.change}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-dark-bg/60 rounded-lg p-3 border border-paytm-border/50 dark:border-dark-border/50">
                    <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">Recommended Action</p>
                    <p className="text-sm font-medium text-paytm-navy dark:text-dark-text">{alert.action}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-xs text-paytm-text/50 dark:text-dark-text-secondary ml-4">
                <Clock size={14} />
                <span>{alert.timestamp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Demo Note */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl">
        <div className="flex items-start space-x-3">
          <Info size={20} className="text-paytm-blue mt-0.5" />
          <div>
            <h4 className="font-semibold text-paytm-navy dark:text-dark-text mb-1">Demo Mode</h4>
            <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">
              Vyapaar Pulse uses AI to analyze your transaction patterns and detect anomalies in real-time. 
              These alerts are generated from sample data. In production, the system will monitor your actual business metrics 
              and provide proactive insights to help you make better decisions.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
