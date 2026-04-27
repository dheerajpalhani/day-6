import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, AlertTriangle, ShieldCheck, Edit3, Check, X } from 'lucide-react';

const BudgetPlanner = ({ budgets, categoryStats, onUpdateBudget, healthScore }) => {
  const [editingCategory, setEditingCategory] = useState(null);
  const [tempValue, setTempValue] = useState('');

  const handleEdit = (category, currentLimit) => {
    setEditingCategory(category);
    setTempValue(currentLimit.toString());
  };

  const handleSave = (category) => {
    onUpdateBudget(category, tempValue);
    setEditingCategory(null);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold">Budget Allocation</h2>
          <p className="text-sm text-silver/60">Monitor your spending limits</p>
        </div>
        <div className="p-3 bg-graphite rounded-xl border border-white/5">
          <Target className="w-6 h-6 text-gold" />
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(budgets).map(([category, limit], idx) => {
          const spent = categoryStats.find(s => s.name === category)?.value || 0;
          const percentage = Math.min((spent / limit) * 100, 100);
          const isOver = spent > limit;
          const isEditing = editingCategory === category;

          return (
            <div key={category} className="group relative">
              <div className="flex justify-between items-end mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white group-hover:text-gold transition-colors">{category}</h4>
                    {!isEditing && (
                      <button 
                        onClick={() => handleEdit(category, limit)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-gold"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  
                  {isEditing ? (
                    <div className="flex items-center gap-2 mt-1">
                      <input 
                        autoFocus
                        type="number"
                        value={tempValue}
                        onChange={(e) => setTempValue(e.target.value)}
                        className="premium-input py-1 px-2 text-xs w-24 h-7"
                      />
                      <button onClick={() => handleSave(category)} className="text-emerald hover:scale-110 transition-transform">
                        <Check className="w-4 h-4" />
                      </button>
                      <button onClick={() => setEditingCategory(null)} className="text-crimson hover:scale-110 transition-transform">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <p className="text-[10px] text-silver/40 uppercase tracking-widest font-bold">
                      ₹{spent.toLocaleString()} / ₹{limit.toLocaleString()}
                    </p>
                  )}
                </div>
                
                {!isEditing && (
                  isOver ? (
                    <div className="flex items-center gap-1 text-crimson text-[10px] font-bold uppercase animate-pulse">
                      <AlertTriangle className="w-3 h-3" /> Over Budget
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-emerald text-[10px] font-bold uppercase">
                      <ShieldCheck className="w-3 h-3" /> Safe
                    </div>
                  )
                )}
              </div>
              
              <div className="h-2 bg-graphite rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  className={`h-full rounded-full transition-colors duration-500 ${isOver ? 'bg-crimson shadow-[0_0_10px_rgba(220,38,38,0.4)]' : 'bg-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]'}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-gold/5 border border-gold/10 rounded-xl flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-xs ${
          healthScore > 80 ? 'border-emerald text-emerald' : healthScore > 50 ? 'border-gold text-gold' : 'border-crimson text-crimson'
        }`}>
          {Math.round(healthScore)}%
        </div>
        <div>
          <p className="text-xs font-bold text-white uppercase tracking-tight">Financial Health Score</p>
          <p className="text-[10px] text-silver/60">
            {healthScore > 80 ? 'Excellent discipline. Your portfolio is thriving.' : 
             healthScore > 50 ? 'Stable performance. Some optimizations possible.' : 
             'Warning: Budget violations detected. Immediate review advised.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BudgetPlanner;
