
import React, { useState, useMemo, useCallback } from 'react';
import { Tab, Transaction, Expense, Loan, StatementEntry } from './types';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ExpensesView from './components/ExpensesView';
import LoansView from './components/LoansView';
import StatementView from './components/StatementView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);

  // Mock Data
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 't1', date: '2024-07-28', name: 'Client Project A', hours: 40, amount: 5000, status: 'Paid', optional: 'Web Development' },
    { id: 't2', date: '2024-07-27', name: 'Client Project B', hours: 25, amount: 3500, status: 'Pending', optional: 'UI/UX Design' },
    { id: 't3', date: '2024-07-26', name: 'Consulting Gig', amount: 1200, status: 'Paid' },
  ]);

  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 'e1', date: '2024-07-28', description: 'Software Subscription', amount: 150 },
    { id: 'e2', date: '2024-07-25', description: 'Office Supplies', amount: 80 },
    { id: 'e3', date: '2024-07-22', description: 'Cloud Hosting Bill', amount: 250 },
  ]);

  const [loans, setLoans] = useState<Loan[]>([
      { id: 'l1', name: 'Business Startup Loan', totalAmount: 25000, amountPaid: 10000, nextPaymentDate: '2024-08-15' },
      { id: 'l2', name: 'Equipment Financing', totalAmount: 8000, amountPaid: 6500, nextPaymentDate: '2024-08-20' },
  ]);
  
  const financialSummary = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todaysRevenue = transactions
      .filter(t => t.date === today && t.status === 'Paid')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalRevenue = transactions
      .filter(t => t.status === 'Paid')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalCompanyAmount = totalRevenue - totalExpenses;
    const pendingAmount = transactions
      .filter(t => t.status === 'Pending')
      .reduce((sum, t) => sum + t.amount, 0);

    return { todaysRevenue, totalCompanyAmount, pendingAmount };
  }, [transactions, expenses]);

  const statementData = useMemo<StatementEntry[]>(() => {
    // FIX: Add 'id' property to revenue entries to satisfy DataTable's data requirement.
    const revenueEntries: StatementEntry[] = transactions.map(t => ({
      id: t.id,
      date: t.date,
      name: t.name,
      type: 'Revenue',
      hours: t.hours,
      amount: t.amount,
      status: t.status,
      optional: t.optional,
    }));
    // FIX: Add 'id' property to expense entries to satisfy DataTable's data requirement.
    const expenseEntries: StatementEntry[] = expenses.map(e => ({
        id: e.id,
        date: e.date,
        name: e.description,
        type: 'Expense',
        amount: e.amount,
        status: 'N/A',
    }));
    // Assuming loan payments are also expenses, but could be tracked differently.
    // For this example, loans are separate and not in the statement.

    return [...revenueEntries, ...expenseEntries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, expenses]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [{...transaction, id: `t${Date.now()}`}, ...prev]);
  }, []);

  const addExpense = useCallback((expense: Omit<Expense, 'id'>) => {
    setExpenses(prev => [{...expense, id: `e${Date.now()}`}, ...prev]);
  }, []);
  
  const renderContent = () => {
    switch (activeTab) {
      case Tab.Home:
        return <HomeView transactions={transactions} onAddTransaction={addTransaction} />;
      case Tab.Expenses:
        return <ExpensesView expenses={expenses} onAddExpense={addExpense} />;
      case Tab.Loans:
        return <LoansView loans={loans} />;
      default:
        return <HomeView transactions={transactions} onAddTransaction={addTransaction} />;
    }
  };

  return (
    <div className="min-h-screen text-gray-200 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-screen-2xl mx-auto">
        <Header 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          summary={financialSummary}
        />
        <main className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2">
                {renderContent()}
            </div>
            <div className="xl:col-span-1">
                <StatementView data={statementData}/>
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;