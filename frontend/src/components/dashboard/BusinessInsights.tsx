import React from 'react';
import { TrendingUp, Calendar, IndianRupee, LightbulbIcon } from 'lucide-react';
import type { BusinessInsight } from '../../types';

interface BusinessInsightsProps {
  insights: BusinessInsight[];
}

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={20} />,
  Calendar: <Calendar size={20} />,
  IndianRupee: <IndianRupee size={20} />,
};

export const BusinessInsights: React.FC<BusinessInsightsProps> = ({ insights }) => {
  const getIconColor = (type: BusinessInsight['type']) => {
    switch (type) {
      case 'positive':
        return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-500/10';
      case 'negative':
        return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10';
      default:
        return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10';
    }
  };

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
      <div className="flex items-center space-x-2 mb-4">
        <LightbulbIcon size={20} className="text-paytm-blue" />
        <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Business Insights</h3>
      </div>
      <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mb-6">
        AI-powered insights based on your transaction patterns
      </p>

      <div className="space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="flex items-start space-x-4 p-4 bg-paytm-light-bg dark:bg-dark-bg rounded-lg hover:bg-paytm-light-bg/80 dark:hover:bg-dark-surface transition-colors"
          >
            <div className={`p-2 rounded-lg ${getIconColor(insight.type)}`}>
              {iconMap[insight.icon] || <TrendingUp size={20} />}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-paytm-navy dark:text-dark-text mb-1">{insight.title}</h4>
              <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">{insight.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-lg">
        <p className="text-xs text-blue-800 dark:text-blue-300">
          <strong>Demo Note:</strong> These insights are generated from sample transaction data for demonstration purposes.
        </p>
      </div>
    </div>
  );
};
