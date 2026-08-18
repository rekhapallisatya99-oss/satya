import React from 'react';
import {
  TrendingUp,
  BarChart3,
  RotateCw,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORY_METRICS } from '../../data/mockStoreData';

export const AnalyticsView: React.FC = () => {
  const { formatCurrency, setActiveTab } = useStore();

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Business Intelligence & Metrics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Key operational KPIs, inventory turn ratios, customer acquisition velocity, and margin health.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('advisor')}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Generate Algorithmic Recommendations</span>
        </button>
      </div>

      {/* 2. Key Analytics Indicators Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Metric 1: Revenue Growth */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Revenue Growth
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-playfair text-3xl font-bold text-slate-900 font-mono">
            +24.8%
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Quarter-over-Quarter gross trajectory
          </div>
        </div>

        {/* Metric 2: Order Growth */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Order Growth
            </span>
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-playfair text-3xl font-bold text-slate-900 font-mono">
            +18.2%
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Net checkout volume expansion
          </div>
        </div>

        {/* Metric 3: Inventory Turnover */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Inventory Turnover
            </span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <RotateCw className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-playfair text-3xl font-bold text-slate-900 font-mono">
            4.2x
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-semibold">
            Industry Benchmark: 3.5x (Top 10%)
          </div>
        </div>

        {/* Metric 4: Gross Margin */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Blended Gross Margin
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-playfair text-3xl font-bold text-slate-900 font-mono">
            62.4%
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Weighted across couture & ready-to-wear
          </div>
        </div>
      </div>

      {/* 3. Category Share & Detailed Performance Table */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-playfair text-lg font-bold text-slate-900">
              Merchandising Efficiency by Category
            </h3>
            <p className="text-xs text-slate-500">
              Direct profitability and turnaround speed per garment line
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3">Category</th>
                <th className="pb-3">Revenue Share</th>
                <th className="pb-3">Gross Revenue</th>
                <th className="pb-3">Weekly Growth</th>
                <th className="pb-3">Margin Health</th>
                <th className="pb-3 text-right">Turnover Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CATEGORY_METRICS.map((cat) => (
                <tr key={cat.name} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span>{cat.name}</span>
                  </td>
                  <td className="py-3.5 font-mono font-bold text-slate-700">{cat.share}%</td>
                  <td className="py-3.5 font-mono font-bold text-slate-900">{formatCurrency(cat.revenue)}</td>
                  <td className="py-3.5">
                    <span className={`font-semibold ${cat.growth.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {cat.growth}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-900 rounded-full" style={{ width: `${Math.min(90, cat.share * 2 + 30)}%` }} />
                    </div>
                  </td>
                  <td className="py-3.5 text-right font-mono font-bold text-slate-700">
                    Optimal
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
