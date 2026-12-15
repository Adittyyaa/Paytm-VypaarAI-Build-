import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { TrendingUp, Calendar, Target, AlertCircle } from 'lucide-react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface ForecastData {
  date: string;
  actual?: number;
  predicted: number;
  lower: number;
  upper: number;
}

const generateForecastData = (): ForecastData[] => {
  const data: ForecastData[] = [];
  const today = new Date();
  
  // Historical data (last 7 days)
  for (let i = 7; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const baseRevenue = 18000;
    const variance = (Math.random() - 0.5) * 4000;
    
    data.push({
      date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      actual: Math.round(baseRevenue + variance),
      predicted: Math.round(baseRevenue + variance),
      lower: Math.round(baseRevenue + variance - 2000),
      upper: Math.round(baseRevenue + variance + 2000),
    });
  }
  
  // Forecast data (next 7 days)
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const trend = i * 300; // Growing trend
    const baseRevenue = 18000 + trend;
    
    data.push({
      date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      predicted: Math.round(baseRevenue),
      lower: Math.round(baseRevenue - 3000),
      upper: Math.round(baseRevenue + 3000),
    });
  }
  
  return data;
};

export const Forecast: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '14d' | '30d'>('7d');
  const forecastData = generateForecastData();
  
  const totalForecast = forecastData
    .filter(d => !d.actual)
    .reduce((sum, d) => sum + d.predicted, 0);
  
  const avgDaily = Math.round(totalForecast / 7);
  const growthRate = 12.5; // Sample growth rate

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-dark-surface p-3 rounded-lg shadow-lg border border-dark-border">
          <p className="text-xs text-paytm-text/60 dark:text-dark-text-secondary mb-1">{data.date}</p>
          {data.actual && (
            <p className="text-sm font-semibold text-paytm-navy dark:text-dark-text mb-1">
              Actual: ₹{data.actual.toLocaleString('en-IN')}
            </p>
          )}
          <p className="text-sm font-semibold text-paytm-blue">
            Forecast: ₹{data.predicted.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-paytm-text/50 dark:text-dark-text-secondary mt-1">
            Range: ₹{data.lower.toLocaleString('en-IN')} - ₹{data.upper.toLocaleString('en-IN')}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <MainLayout title="Sales Forecast" subtitle="AI-powered revenue predictions">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Target size={20} className="text-paytm-blue" />
            <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">7-Day Forecast</p>
          </div>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">₹{totalForecast.toLocaleString('en-IN')}</p>
        </div>
        
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar size={20} className="text-paytm-blue" />
            <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Avg Daily</p>
          </div>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">₹{avgDaily.toLocaleString('en-IN')}</p>
        </div>
        
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp size={20} className="text-green-600 dark:text-green-400" />
            <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Growth Rate</p>
          </div>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">+{growthRate}%</p>
        </div>
        
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle size={20} className="text-paytm-blue" />
            <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Confidence</p>
          </div>
          <p className="text-2xl font-bold text-paytm-navy dark:text-dark-text">87%</p>
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text">Revenue Forecast</h3>
            <p className="text-sm text-paytm-text/60 dark:text-dark-text-secondary mt-1">Historical data and AI predictions</p>
          </div>
          
          <div className="flex items-center bg-paytm-light-bg dark:bg-dark-bg rounded-lg p-1">
            {(['7d', '14d', '30d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  timeRange === range
                    ? 'bg-dark-surface text-paytm-navy dark:text-dark-text shadow-sm'
                    : 'text-paytm-text/60 dark:text-dark-text-secondary hover:text-paytm-navy dark:text-dark-text'
                }`}
              >
                {range === '7d' ? '7 Days' : range === '14d' ? '14 Days' : '30 Days'}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-paytm-navy rounded-full"></div>
            <span className="text-sm text-paytm-text dark:text-dark-text">Actual</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-paytm-blue rounded-full"></div>
            <span className="text-sm text-paytm-text dark:text-dark-text">Forecast</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-paytm-blue/20 rounded-full"></div>
            <span className="text-sm text-paytm-text dark:text-dark-text">Confidence Range</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={forecastData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRange" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00BAF2" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#00BAF2" stopOpacity={0.01}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="upper" stroke="none" fill="url(#colorRange)" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="#0f172a" />
            <Line type="monotone" dataKey="actual" stroke="#7dd3fc" strokeWidth={2} dot={{ fill: '#7dd3fc', r: 4 }} />
            <Line type="monotone" dataKey="predicted" stroke="#00BAF2" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: '#00BAF2', r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text mb-4">Key Insights</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-paytm-navy dark:text-dark-text">Positive Growth Trend</p>
                <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">Revenue expected to grow by 12.5% over next week</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-paytm-navy dark:text-dark-text">Weekend Peaks</p>
                <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">Saturday and Sunday show highest predicted revenue</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-paytm-navy dark:text-dark-text">Seasonal Pattern</p>
                <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">Model detects consistent weekly patterns</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border p-6">
          <h3 className="text-lg font-semibold text-paytm-navy dark:text-dark-text mb-4">Model Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Algorithm</span>
              <span className="text-sm font-medium text-paytm-navy dark:text-dark-text">Time Series (ARIMA)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Training Data</span>
              <span className="text-sm font-medium text-paytm-navy dark:text-dark-text">90 days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Accuracy</span>
              <span className="text-sm font-medium text-green-600 dark:text-green-400">87%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-paytm-text/60 dark:text-dark-text-secondary">Last Updated</span>
              <span className="text-sm font-medium text-paytm-navy dark:text-dark-text">2 hours ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Note */}
      <div className="p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl">
        <div className="flex items-start space-x-3">
          <AlertCircle size={20} className="text-paytm-blue mt-0.5" />
          <div>
            <h4 className="font-semibold text-paytm-navy dark:text-dark-text mb-1">Demo Forecast</h4>
            <p className="text-sm text-paytm-text/70 dark:text-dark-text-secondary">
              This forecast is generated from sample data using time series analysis. In production, the system will use 
              advanced ML models trained on your actual transaction history to provide accurate revenue predictions and 
              help you plan inventory, staffing, and business strategy.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
