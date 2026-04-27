import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Tag, Calendar, CreditCard, ChevronDown, ChevronUp } from 'lucide-react';

const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Entertainment', 'Bills', 'Investment', 'Health', 'Education', 'Others'];

const TransactionManager = ({ transactions, onAdd, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;
    onAdd(formData);
    setFormData({
      description: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    });
    setIsOpen(false);
  };

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Transaction History</h2>
          <p className="text-sm text-silver/60">Manage your recent cash flows</p>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="gold-button flex items-center gap-2 py-2 px-4 text-sm"
        >
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isOpen ? 'Close' : 'Add Entry'}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white/5"
          >
            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-xs font-bold text-silver/60 uppercase">Description</label>
                <input 
                  type="text" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Rent, Coffee, etc."
                  className="premium-input w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-silver/60 uppercase">Amount (₹)</label>
                <input 
                  type="number" 
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  placeholder="0.00"
                  className="premium-input w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-silver/60 uppercase">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="premium-input w-full appearance-none"
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat} className="bg-charcoal">{cat}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-silver/60 uppercase">Type</label>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, type: 'expense'})}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${formData.type === 'expense' ? 'bg-crimson text-white' : 'bg-graphite text-silver/40'}`}
                  >
                    Expense
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, type: 'income'})}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${formData.type === 'income' ? 'bg-emerald text-white' : 'bg-graphite text-silver/40'}`}
                  >
                    Income
                  </button>
                </div>
              </div>
              <button type="submit" className="gold-button h-[42px]">
                Confirm Entry
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-0 max-h-[400px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-charcoal/90 backdrop-blur-md text-[10px] uppercase tracking-widest text-silver/40 font-bold">
            <tr>
              <th className="px-6 py-4">Transaction</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Amount</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-silver/40 italic">
                  No transactions recorded yet.
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <motion.tr 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={t.id} 
                  className="group hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${t.type === 'income' ? 'bg-emerald/10 text-emerald' : 'bg-crimson/10 text-crimson'}`}>
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <span className="font-semibold">{t.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-graphite px-3 py-1 rounded-full text-xs text-silver/80 border border-white/5">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-silver/60">
                    {new Date(t.date).toLocaleDateString()}
                  </td>
                  <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-emerald' : 'text-silver'}`}>
                    {t.type === 'income' ? '+' : '-'}₹{Number(t.amount).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="p-2 text-silver/20 hover:text-crimson transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionManager;
