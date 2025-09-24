
import React from 'react';
import { Tab } from '../types';
import StatCard from './StatCard';
import { MenuIcon } from './icons/MenuIcon';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  summary: {
    todaysRevenue: number;
    totalCompanyAmount: number;
    pendingAmount: number;
  };
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, summary }) => {
  const tabs: Tab[] = [Tab.Home, Tab.Expenses, Tab.Loans];
  
  return (
    <header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatCard title="Today's Revenue" value={summary.todaysRevenue} isCurrency={true} />
        <StatCard title="Present Total Company Amount" value={summary.totalCompanyAmount} isCurrency={true} />
        <StatCard title="Pending Amount" value={summary.pendingAmount} isCurrency={true} />
      </div>

      <nav className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-2 border border-slate-700">
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
                {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${
                    activeTab === tab 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-gray-300 hover:bg-slate-700'
                    }`}
                >
                    {tab}
                </button>
                ))}
            </div>
            <button className="p-2 rounded-lg text-gray-300 hover:bg-slate-700 transition-colors duration-200">
                <MenuIcon />
            </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
