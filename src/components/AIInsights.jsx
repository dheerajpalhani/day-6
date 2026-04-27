import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Zap, AlertCircle, CheckCircle2, Copy, Check } from 'lucide-react';
import { getAIInsights } from '../services/gemini';

const AIInsights = ({ transactions }) => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [error, setError] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const generateInsights = async () => {
    if (!apiKey) {
      setError('Please provide a Google AI Studio API Key in the settings.');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      localStorage.setItem('gemini_api_key', apiKey);
      const data = await getAIInsights(transactions, apiKey);
      setInsights(data);
    } catch (err) {
      const errorMsg = err.response?.data?.error?.message || err.message || 'Failed to generate insights.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertCircle className="text-crimson" />;
      case 'success': return <CheckCircle2 className="text-emerald" />;
      default: return <Zap className="text-gold" />;
    }
  };

  return (
    <div className="glass-card p-6 border-gold/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Brain className="w-32 h-32 text-gold" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-gold/20 p-1.5 rounded-lg">
              <Sparkles className="w-4 h-4 text-gold" />
            </div>
            <h2 className="text-xl font-bold">Intelligent Analysis</h2>
          </div>
          <p className="text-sm text-silver/60">AI-driven financial strategies and observations</p>
        </div>
        
        <div className="flex gap-3">
          <input 
            type="password" 
            placeholder="Gemini API Key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="premium-input text-xs w-full md:w-40 h-10"
          />
          <button 
            onClick={generateInsights}
            disabled={loading || transactions.length === 0}
            className={`gold-button h-10 px-4 text-sm flex items-center gap-2 whitespace-nowrap ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-luxury-black/30 border-t-luxury-black rounded-full animate-spin" />
                Analyzing...
              </>
            ) : 'Generate Insights'}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-crimson/10 border border-crimson/20 rounded-xl text-crimson text-sm flex items-center gap-3">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {insights.length > 0 ? (
            insights.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-graphite/40 border border-white/5 rounded-xl p-5 hover:border-gold/30 transition-all group relative"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-luxury-black rounded-lg border border-white/5">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                      item.impact === 'high' ? 'border-crimson/30 text-crimson' : 'border-gold/30 text-gold'
                    }`}>
                      {item.impact} Impact
                    </span>
                    <button 
                      onClick={() => copyToClipboard(item.insight, idx)}
                      className="p-1.5 text-silver/40 hover:text-white transition-colors"
                    >
                      {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
                <h4 className="font-bold mb-1 text-white group-hover:text-gold transition-colors">{item.title}</h4>
                <p className="text-sm text-silver/60 leading-relaxed">{item.insight}</p>
              </motion.div>
            ))
          ) : !loading && (
            <div className="col-span-2 py-12 text-center text-silver/20 italic bg-graphite/20 rounded-2xl border border-dashed border-white/5">
              {transactions.length === 0 
                ? 'Record some transactions to enable AI analysis' 
                : 'Click "Generate Insights" to start AI analysis'}
            </div>
          )}
          
          {loading && (
            [1, 2, 3, 4].map(i => (
              <div key={i} className="bg-graphite/20 rounded-xl p-5 border border-white/5 space-y-4">
                <div className="flex justify-between">
                  <div className="w-10 h-10 bg-graphite/40 animate-pulse rounded-lg" />
                  <div className="w-20 h-4 bg-graphite/40 animate-pulse rounded" />
                </div>
                <div className="w-3/4 h-5 bg-graphite/40 animate-pulse rounded" />
                <div className="space-y-2">
                  <div className="w-full h-3 bg-graphite/40 animate-pulse rounded" />
                  <div className="w-5/6 h-3 bg-graphite/40 animate-pulse rounded" />
                </div>
              </div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIInsights;
