import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet, PiggyBank, Target } from 'lucide-react';

const icons = {
  balance: Wallet,
  income: TrendingUp,
  expenses: TrendingDown,
  savings: PiggyBank,
  budget: Target
};

const FinanceCard = ({ title, amount, type, trend, color = "gold" }) => {
  const Icon = icons[type] || Wallet;
  
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 relative overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-${color}/10 blur-3xl group-hover:bg-${color}/20 transition-all duration-500 rounded-full`} />
      
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl bg-graphite border border-white/5 text-${color} shadow-lg`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-emerald/10 text-emerald' : 'bg-crimson/10 text-crimson'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>

      <div>
        <p className="text-silver/60 text-sm font-medium mb-1 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold tracking-tight">
          ₹{amount.toLocaleString('en-IN')}
        </h3>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div className="h-1 flex-1 bg-graphite rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '70%' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`h-full bg-${color}`} 
          />
        </div>
      </div>
    </motion.div>
  );
};

export default FinanceCard;
