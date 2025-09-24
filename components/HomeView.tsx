
import React, { useState } from 'react';
import { Transaction } from '../types';
import DataTable from './DataTable';

interface HomeViewProps {
  transactions: Transaction[];
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ transactions, onAddTransaction }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [status, setStatus] = useState<'Paid' | 'Pending'>('Paid');
    const [hours, setHours] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!name || !amount || !date) return;
        onAddTransaction({
            name,
            amount: parseFloat(amount),
            date,
            status,
            hours: hours ? parseInt(hours, 10) : undefined,
        });
        setName('');
        setAmount('');
        setHours('');
    }

  const columns = [
    { key: 'date', header: 'Date' },
    { key: 'name', header: 'Name' },
    { key: 'hours', header: 'Hours' },
    { key: 'amount', header: '$', render: (item: Transaction) => `$${item.amount.toFixed(2)}` },
    { key: 'status', header: 'Status', render: (item: Transaction) => (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
            item.status === 'Paid' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
        }`}>
            {item.status}
        </span>
    )},
    { key: 'optional', header: 'Optional' },
  ];

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg space-y-4">
        <h3 className="text-lg font-bold text-white">Add New Revenue</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="md:col-span-2 bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            <input type="number" placeholder="Hours" value={hours} onChange={e => setHours(e.target.value)} className="bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            <input type="number" placeholder="Amount ($)" value={amount} onChange={e => setAmount(e.target.value)} className="bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <label className="text-gray-300">Status:</label>
                <div className="flex items-center space-x-2">
                    <button type="button" onClick={() => setStatus('Paid')} className={`px-3 py-1 text-sm rounded-md ${status === 'Paid' ? 'bg-green-600 text-white' : 'bg-slate-600 text-gray-300'}`}>Paid</button>
                    <button type="button" onClick={() => setStatus('Pending')} className={`px-3 py-1 text-sm rounded-md ${status === 'Pending' ? 'bg-yellow-600 text-white' : 'bg-slate-600 text-gray-300'}`}>Pending</button>
                </div>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                Add Transaction
            </button>
        </div>
      </form>
      <DataTable title="Revenue" columns={columns} data={transactions} />
    </div>
  );
};

export default HomeView;
