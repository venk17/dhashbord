import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';
import './ActivityCard.css';

const ActivityCard = () => {
  const data = [
    { name: 'Transactions', value: 35, color: '#8b5cf6' },
    { name: 'Sales', value: 25, color: '#3b82f6' },
    { name: 'Payouts', value: 20, color: '#10b981' },
    { name: 'Reports', value: 20, color: '#f59e0b' },
  ];

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3>Activity</h3>
        <div className="activity-growth">
          <TrendingUp size={16} />
          <span>+13% Since last week</span>
        </div>
      </div>
      <div className="activity-content">
        <div className="donut-chart">
          <ResponsiveContainer width={120} height={120}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={45}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="activity-legend">
          {data.map((entry, index) => (
            <div key={index} className="legend-item">
              <span 
                className="legend-dot" 
                style={{ backgroundColor: entry.color }}
              ></span>
              <span className="legend-label">{entry.name}</span>
              <span className="legend-value">{entry.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;