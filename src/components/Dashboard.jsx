import React from 'react';
import ProfitCard from './ProfitCard';
import SalesReport from './SalesReport';
import AnalyticalAI from './AnalyticalAI';
import ActivityCard from './ActivityCard';
import InvoicesTable from './InvoicesTable';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        <div className="cards-grid">
          <ProfitCard />
          <SalesReport />
          <AnalyticalAI />
          <ActivityCard />
        </div>
        <InvoicesTable />
      </div>
    </div>
  );
};

export default Dashboard;