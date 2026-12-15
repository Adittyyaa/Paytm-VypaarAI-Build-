import React from 'react';
import { Zap, AlertCircle, CheckCircle, Info } from 'lucide-react';
import type { PulseAlert } from '../../types';

interface VyapaarPulsePreviewProps {
  alerts: PulseAlert[];
}

export const VyapaarPulsePreview: React.FC<VyapaarPulsePreviewProps> = ({ alerts }) => {
  const getSeverityIcon = (severity: PulseAlert['severity']) => {
    switch (severity) {
      case 'warning':
        return <AlertCircle size={20} className="text-amber-600 dark:text-amber-400" />;
      case 'success':
        return <CheckCircle size={20} className="text-green-600 dark:text-green-400" />;
      default:
        return <Info size={20} className="text-blue-600 dark:text-blue-400" />;
    }
  };

  const getSeverityStyle = (severity: PulseAlert['severity']) => {
    switch (severity) {
      case 'warning':
        return 'bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20';
      case 'success':
        return 'bg-green-50 border-green-200 dark:bg-green-500/10 dark:border-green-500/20';
      default:
        return 'bg-blue-50 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20';
    }
  };

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Zap size={20} className="text-paytm-blue" />
          <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Vyapaar Pulse</h3>
        </div>
        <button className="text-sm text-paytm-blue hover:text-paytm-secondary-blue dark:hover:text-paytm-blue/80 font-medium">
          View All Alerts →
        </button>
      </div>
      <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-6">
        AI-powered early warning system for your business
      </p>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`p-4 rounded-lg border ${getSeverityStyle(alert.severity)}`}>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5">{getSeverityIcon(alert.severity)}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-paytm-navy dark:text-dark-text">{alert.title}</h4>
                  <div className="text-right">
                    <p className="text-sm font-bold text-paytm-navy dark:text-dark-text">{alert.metric}</p>
                    <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary">{alert.change}</p>
                  </div>
                </div>
                <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary mb-2">{alert.description}</p>
                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-paytm-text/60 dark:text-dark-text-secondary">Suggested action:</span>
                  <span className="font-medium text-paytm-navy dark:text-dark-text">{alert.action}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
