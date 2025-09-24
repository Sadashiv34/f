
import React from 'react';
import { StatementEntry } from '../types';
import DataTable from './DataTable';

interface StatementViewProps {
  data: StatementEntry[];
}

const StatementView: React.FC<StatementViewProps> = ({ data }) => {
  const columns = [
    { key: 'date', header: 'Date' },
    { key: 'name', header: 'Name' },
    { key: 'type', header: 'Type', render: (item: StatementEntry) => (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
            item.type === 'Revenue' ? 'bg-sky-500/20 text-sky-300' : 
            item.type === 'Expense' ? 'bg-red-500/20 text-red-300' :
            'bg-purple-500/20 text-purple-300'
        }`}>
            {item.type}
        </span>
    )},
    { key: 'amount', header: '$', render: (item: StatementEntry) => (
        <span className={item.type === 'Expense' ? 'text-red-400' : 'text-green-400'}>
            {item.type === 'Expense' ? '-' : '+'}${item.amount.toFixed(2)}
        </span>
    )},
    { key: 'status', header: 'Status', render: (item: StatementEntry) => (
        item.status !== 'N/A' ? 
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
            item.status === 'Paid' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
        }`}>
            {item.status}
        </span> : <span className="text-gray-500">-</span>
    )},
  ];

  return (
    <div className="sticky top-8">
        <DataTable title="Monthly/Weekly Statement" columns={columns} data={data} />
    </div>
  );
};

export default StatementView;
