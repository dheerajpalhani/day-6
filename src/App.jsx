import React from 'react';
import Navbar from './components/Navbar';
import FinanceCard from './components/FinanceCard';
import TransactionManager from './components/TransactionManager';
import AIInsights from './components/AIInsights';
import AnalyticsCharts from './components/AnalyticsCharts';
import BudgetPlanner from './components/BudgetPlanner';
import { useFinance } from './hooks/useFinance';
import { motion } from 'framer-motion';

function App() {
  const { 
    transactions, 
    budgets, 
    stats, 
    categoryStats, 
    addTransaction, 
    deleteTransaction,
    updateBudget
  } = useFinance();

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pt-32 space-y-10">
        {/* Hero / Summary Section */}
        <section id="overview">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">
                Executive <span className="text-gold">Portfolio</span>
              </h1>
              <p className="text-silver/60">Welcome back, James. Here's your real-time financial intelligence.</p>
            </div>
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-[10px] font-bold text-silver/40 uppercase tracking-widest">Market Status</p>
                <div className="flex items-center gap-2 text-emerald text-sm font-bold">
                  <div className="w-1.5 h-1.5 bg-emerald rounded-full animate-pulse" />
                  Live Insights Active
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FinanceCard title="Total Balance" amount={stats.balance} type="balance" trend={2.4} color="gold" />
            <FinanceCard title="Monthly Income" amount={stats.income} type="income" trend={12.1} color="emerald" />
            <FinanceCard title="Total Expenses" amount={stats.expenses} type="expenses" trend={-4.5} color="crimson" />
            <FinanceCard title="Savings Ratio" amount={stats.savings} type="savings" trend={5.2} color="amber" />
          </div>
        </section>

        {/* AI Insights Section */}
        <motion.section
          id="insights"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AIInsights transactions={transactions} />
        </motion.section>

        {/* Analytics & Charts */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div id="analytics" className="xl:col-span-2 space-y-8">
            <AnalyticsCharts transactions={transactions} categoryData={categoryStats} />
            <div id="transactions">
              <TransactionManager 
                transactions={transactions} 
                onAdd={addTransaction} 
                onDelete={deleteTransaction} 
              />
            </div>
          </div>
          
          <div id="budgeting" className="xl:col-span-1">
            <BudgetPlanner 
              budgets={budgets} 
              categoryStats={categoryStats} 
              onUpdateBudget={updateBudget}
              healthScore={stats.healthScore}
            />
          </div>
        </section>
      </main>

      {/* Luxury Footer Decor */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gold-gradient opacity-20" />
    </div>
  );
}

export default App;
