
import React from 'react';
import { Loan } from '../types';
import DataTable from './DataTable';

interface LoansViewProps {
  loans: Loan[];
}

const LoansView: React.FC<LoansViewProps> = ({ loans }) => {
  const loanSummaryColumns = [
    { key: 'name', header: 'Name' },
    { key: 'amountLeft', header: '$', render: (item: Loan) => `$${(item.totalAmount - item.amountPaid).toFixed(2)}`},
    { key: 'nextPaymentDate', header: 'Amount Paying Date' },
  ];

  const loanDetailsColumns = [
    { key: 'date', header: 'Date', render: (item: Loan) => item.nextPaymentDate },
    { key: 'name', header: 'Name' },
    { key: 'totalAmount', header: 'Total ($)', render: (item: Loan) => `$${item.totalAmount.toFixed(2)}` },
    { key: 'amountPaid', header: 'Paid ($)', render: (item: Loan) => `$${item.amountPaid.toFixed(2)}` },
    { key: 'status', header: 'Status', render: (item: Loan) => (
        <span className="text-orange-300">Ongoing</span>
    )},
    { key: 'optional', header: 'Optional' },
  ];

  return (
    <div className="space-y-8">
      <DataTable title="Total Loan Left" columns={loanSummaryColumns} data={loans} />
      <DataTable title="Loan Details" columns={loanDetailsColumns} data={loans} />
    </div>
  );
};

export default LoansView;
