
import React from 'react';

interface StatCardProps {
  title: string;
  value: number;
  isCurrency?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, isCurrency = false }) => {
  const formatValue = isCurrency 
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
    : value.toLocaleString();
    
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-5 rounded-xl border border-slate-700 shadow-lg">
      <h3 className="text-sm font-medium text-gray-400 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white tracking-tight">{formatValue}</p>
    </div>
  );
};

export default StatCard;
