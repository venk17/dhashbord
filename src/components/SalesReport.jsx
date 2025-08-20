import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import './SalesReport.css';

const SalesReport = () => {
  const data = [
    { name: 'Mon', earnings: 4000, payments: 2400 },
    { name: 'Tue', earnings: 3000, payments: 1398 },
    { name: 'Wed', earnings: 2000, payments: 9800 },
    { name: 'Thu', earnings: 8000, payments: 3908, highlight: true },
    { name: 'Fri', earnings: 1890, payments: 4800 },
    { name: 'Sat', earnings: 2390, payments: 3800 },
    { name: 'Sun', earnings: 3490, payments: 4300 },
  ];

  return (
    <div className="sales-report">
      <div className="sales-header">
        <h3>Sales Report</h3>
        <span className="sales-period">Weekly</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis hide />
            <Bar 
              dataKey="earnings" 
              fill="var(--accent-color)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-dot earnings"></span>
          <span>Earnings</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot payments"></span>
          <span>Payments</span>
        </div>
      </div>
    </div>
  );
};

export default SalesReport;