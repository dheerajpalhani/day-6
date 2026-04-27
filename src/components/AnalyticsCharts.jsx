import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, Legend 
} from 'recharts';

const COLORS = ['#D4AF37', '#C0C0C0', '#FFFFFF', '#22C55E', '#FFB800', '#DC2626', '#232323'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-charcoal/90 backdrop-blur-md border border-gold/20 p-3 rounded-lg shadow-2xl">
        <p className="text-xs font-bold text-silver/60 uppercase mb-1">{label}</p>
        <p className="text-lg font-bold text-gold">₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const AnalyticsCharts = ({ transactions, categoryData }) => {
  // Process data for trend chart
  const trendData = transactions
    .reduce((acc, t) => {
      const date = new Date(t.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      const existing = acc.find(item => item.date === date);
      if (existing) {
        if (t.type === 'expense') existing.expense += Number(t.amount);
        else existing.income += Number(t.amount);
      } else {
        acc.push({ 
          date, 
          expense: t.type === 'expense' ? Number(t.amount) : 0,
          income: t.type === 'income' ? Number(t.amount) : 0 
        });
      }
      return acc;
    }, [])
    .slice(-7)
    .reverse();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-6">Cash Flow Trend</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#C0C0C0', fontSize: 10}} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#C0C0C0', fontSize: 10}}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="income" 
                stroke="#22C55E" 
                fillOpacity={1} 
                fill="url(#colorIncome)" 
                strokeWidth={3}
              />
              <Area 
                type="monotone" 
                dataKey="expense" 
                stroke="#D4AF37" 
                fillOpacity={1} 
                fill="url(#colorExpense)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-6">Allocation by Category</h3>
        <div className="h-[300px] flex items-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="middle" 
                align="right" 
                layout="vertical"
                formatter={(value) => <span className="text-xs text-silver/60 font-medium">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
