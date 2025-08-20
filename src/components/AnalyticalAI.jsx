import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Dot } from 'recharts';
import './AnalyticalAI.css';

const AnalyticalAI = () => {
  const data = [
    { name: '1', value: 400 },
    { name: '5', value: 600 },
    { name: '10', value: 800, highlight: true },
    { name: '15', value: 700 },
    { name: '20', value: 900 },
    { name: '25', value: 750 },
    { name: '30', value: 850 },
  ];

  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    if (payload.highlight) {
      return <Dot cx={cx} cy={cy} r={4} fill="var(--accent-color)" stroke="var(--card-bg)" strokeWidth={2} />;
    }
    return null;
  };

  return (
    <div className="analytical-ai">
      <div className="ai-header">
        <h3>Analytical AI</h3>
        <span className="ai-period">September 2023</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis hide />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="var(--primary-color)"
              strokeWidth={2}
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="transparent"
              dot={<CustomDot />}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticalAI;