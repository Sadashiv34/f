
import React, { useState } from 'react';
import { Expense } from '../types';
import DataTable from './DataTable';

interface ExpensesViewProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
}

const ExpensesView: React.FC<ExpensesViewProps> = ({ expenses, onAddExpense }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!description || !amount || !date) return;
        onAddExpense({ description, amount: parseFloat(amount), date });
        setDescription('');
        setAmount('');
    }

  const columns = [
    { key: 'date', header: 'Date' },
    { key: 'description', header: 'Expenses' },
    { key: 'amount', header: '$', render: (item: Expense) => `$${item.amount.toFixed(2)}` },
  ];

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg space-y-4">
        <h3 className="text-lg font-bold text-white">Add New Expense</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="md:col-span-1 bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            <input type="number" placeholder="Amount ($)" value={amount} onChange={e => setAmount(e.target.value)} className="bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
        </div>
        <div className="flex justify-end">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                Add Expense
            </button>
        </div>
      </form>
      <DataTable title="Expenses" columns={columns} data={expenses} />
    </div>
  );
};

export default ExpensesView;
