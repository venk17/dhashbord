import React from 'react';
import { MoreVertical } from 'lucide-react';
import './InvoicesTable.css';

const InvoicesTable = () => {
  const invoices = [
    {
      id: 1,
      customer: 'Arlene McCoy',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
      date: '31 Aug 2023',
      amount: '$3,230.2',
      productId: '001423',
      status: 'Paid'
    },
    {
      id: 2,
      customer: 'Jacob Jones',
      avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
      date: '30 Aug 2023',
      amount: '$5,630.5',
      productId: '004533',
      status: 'Unpaid'
    },
    {
      id: 3,
      customer: 'Marvin Butcher',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
      date: '30 Aug 2023',
      amount: '$4,230.0',
      productId: '001784',
      status: 'Paid'
    },
    {
      id: 4,
      customer: 'Ralph Edwards',
      avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
      date: '29 Aug 2023',
      amount: '$3,082.2',
      productId: '001515',
      status: 'Paid'
    }
  ];

  return (
    <div className="invoices-table">
      <div className="table-header">
        <h3>Invoices (3,251 invoices)</h3>
        <button className="report-btn">Report</button>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Product ID</th>
              <th>Status</th>
              <th>Option</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="table-row">
                <td className="customer-cell">
                  <img 
                    src={invoice.avatar} 
                    alt={invoice.customer}
                    className="customer-avatar"
                  />
                  <span>{invoice.customer}</span>
                </td>
                <td>{invoice.date}</td>
                <td className="amount">{invoice.amount}</td>
                <td>{invoice.productId}</td>
                <td>
                  <span className={`status ${invoice.status.toLowerCase()}`}>
                    {invoice.status}
                  </span>
                </td>
                <td>
                  <button className="option-btn">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoicesTable;