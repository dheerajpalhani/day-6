import { useState, useEffect, useMemo } from 'react';

const STORAGE_KEY = 'luxury_finance_data';

const DEMO_TRANSACTIONS = [
  { id: '1', description: 'Monthly Salary', amount: 85000, category: 'Others', type: 'income', date: new Date().toISOString() },
  { id: '2', description: 'Luxury Apartment Rent', amount: 25000, category: 'Bills', type: 'expense', date: new Date().toISOString() },
  { id: '3', description: 'Starbucks Reserve', amount: 450, category: 'Food', type: 'expense', date: new Date().toISOString() },
  { id: '4', description: 'Apple Subscription', amount: 999, category: 'Entertainment', type: 'expense', date: new Date().toISOString() },
  { id: '5', description: 'Stock Dividend', amount: 12000, category: 'Investment', type: 'income', date: new Date().toISOString() },
  { id: '6', description: 'Organic Groceries', amount: 3500, category: 'Food', type: 'expense', date: new Date().toISOString() },
];

export const useFinance = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEMO_TRANSACTIONS;
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_budgets`);
    return saved ? JSON.parse(saved) : {
      Food: 10000,
      Travel: 15000,
      Shopping: 20000,
      Entertainment: 5000,
      Bills: 30000,
      Investment: 50000,
      Health: 10000,
      Education: 15000,
      Others: 5000
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_budgets`, JSON.stringify(budgets));
  }, [budgets]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      date: transaction.date || new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = (category, amount) => {
    setBudgets(prev => ({ ...prev, [category]: Number(amount) }));
  };

  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const balance = income - expenses;
    const savings = income > 0 ? ((income - expenses) / income) * 100 : 0;

    // Calculate Health Score
    let healthScore = 70; // Base score
    if (savings > 20) healthScore += 10;
    if (savings > 40) healthScore += 10;
    
    // Deduct for over-budget categories
    const categories = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {});

    Object.entries(categories).forEach(([cat, spent]) => {
      if (budgets[cat] && spent > budgets[cat]) {
        healthScore -= 5;
      }
    });

    healthScore = Math.max(0, Math.min(100, healthScore));

    return { income, expenses, balance, savings, healthScore };
  }, [transactions, budgets]);

  const categoryStats = useMemo(() => {
    const categories = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {});

    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return {
    transactions,
    budgets,
    stats,
    categoryStats,
    addTransaction,
    deleteTransaction,
    updateBudget
  };
};
