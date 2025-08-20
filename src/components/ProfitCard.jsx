import React from 'react';
import { TrendingUp } from 'lucide-react';
import './ProfitCard.css';

const ProfitCard = () => {
  return (
    <div className="profit-card">
      <div className="profit-header">
        <h3>Profit</h3>
        <div className="profit-icon">
          <TrendingUp size={20} />
        </div>
      </div>
      <div className="profit-amount">$12,895.5</div>
      <div className="profit-subtitle">+14% Since last week</div>
    </div>
  );
};

export default ProfitCard;