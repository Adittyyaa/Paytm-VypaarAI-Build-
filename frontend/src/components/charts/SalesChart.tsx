import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { SalesData } from '../../types';

interface SalesChartProps {
  data: SalesData[];
  type: 'revenue' | 'transactions';
}

export const SalesChart: React.FC<SalesChartProps> = ({ data, type }) => {
  // Dark mode is the only mode: use dark-friendly chart colors
  const axisColor = '#94a3b8';
  const gridColor = '#334155';
  const lineColor = '#38bdf8';

  const isRevenue = type === 'revenue';

  // Format data for display
  const formattedData = data.map((item) => ({
    ...item,
    displayDate: new Date(item.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="p-3 rounded-lg shadow-lg border bg-dark-surface border-dark-border">
          <p className="text-xs mb-1 text-dark-text-secondary">
            {d.displayDate}
          </p>
          {isRevenue ? (
            <p className="text-sm font-semibold text-dark-text">
              ₹{d.revenue.toLocaleString('en-IN')}
            </p>
          ) : (
            <p className="text-sm font-semibold text-dark-text">
              {d.transactions} transactions
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const commonAxisProps = {
    tick: { fill: axisColor, fontSize: 12 },
    tickLine: { stroke: gridColor },
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      {isRevenue ? (
        <LineChart data={formattedData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="displayDate" {...commonAxisProps} />
          <YAxis
            {...commonAxisProps}
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke={lineColor}
            strokeWidth={2}
            dot={{ fill: lineColor, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      ) : (
        <BarChart data={formattedData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="displayDate" {...commonAxisProps} />
          <YAxis {...commonAxisProps} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="transactions" fill={lineColor} radius={[4, 4, 0, 0]} />
        </BarChart>
      )}
    </ResponsiveContainer>
  );
};
