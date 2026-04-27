import React from 'react';
import { LayoutDashboard, Search, Bell, User, Wallet } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-gold-glow group-hover:scale-110 transition-transform duration-500">
            <Wallet className="text-luxury-black w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter">
            AURUM<span className="text-gold">FINANCE</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-silver/60">
          <a href="#overview" className="hover:text-white transition-all">Overview</a>
          <a href="#transactions" className="hover:text-white transition-all">Transactions</a>
          <a href="#budgeting" className="hover:text-white transition-all">Budgeting</a>
          <a href="#insights" className="hover:text-white transition-all">AI Insights</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative group hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver/40 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Search analytics..." 
              className="bg-graphite/40 border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm w-64 focus:outline-none focus:border-gold/30 transition-all"
            />
          </div>
          
          <button className="relative p-2 text-silver/60 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-amber rounded-full border-2 border-luxury-black"></span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white uppercase tracking-widest">James Sterling</p>
              <p className="text-[10px] text-gold font-medium">Elite Member</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-gold/30 p-0.5">
              <div className="w-full h-full rounded-full bg-graphite flex items-center justify-center">
                <User className="w-5 h-5 text-silver" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
