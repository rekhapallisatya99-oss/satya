import React, { useState } from 'react';
import {
  TrendingUp,
  CreditCard,
  ArrowUpRight,
  Download,
  Calendar,
  DollarSign,
  Package,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORY_METRICS, REVENUE_TIMELINE } from '../../data/mockStoreData';
import { ImageWithFallback } from '../common/ImageWithFallback';

export const SalesView: React.FC = () => {
  const { orders, products, formatCurrency, addToast } = useStore();

  const [activeRange, setActiveRange] = useState<'day' | 'week' | 'month'>('week');

  const topSelling = [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4);

  const handleExportCSV = () => {
    addToast('📊 Sales reconciliation report exported successfully (CSV generated).', 'success');
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Sales & Revenue Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time financial reconciliation, average order values (AOV), and channel revenues.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-2xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4 text-slate-500" />
          <span>Export Financial Ledger</span>
        </button>
      </div>

      {/* 2. Top Sales Metrics (Today, Weekly, Monthly, Total) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Today's Sales
          </div>
          <div className="mt-3 font-playfair text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
            {formatCurrency(18450)}
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% vs yesterday
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Weekly Sales
          </div>
          <div className="mt-3 font-playfair text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
            {formatCurrency(112400)}
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +21.8% vs last week
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Monthly Sales
          </div>
          <div className="mt-3 font-playfair text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
            {formatCurrency(482000)}
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +28.5% MoM
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs bg-gradient-to-br from-white to-rose-50/30">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
            Total Net Revenue
          </div>
          <div className="mt-3 font-playfair text-2xl sm:text-3xl font-bold text-rose-950 font-mono">
            {formatCurrency(184650)}
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Average Order Value: <strong className="text-slate-800 font-mono">₹2,840</strong>
          </div>
        </div>
      </div>

      {/* 3. Clean Revenue Chart */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-playfair text-lg font-bold text-slate-900">
              Revenue Trajectory & Daily Volatility
            </h3>
            <p className="text-xs text-slate-500">Continuous daily cadence across omni-channel boutique checkouts</p>
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveRange('day')}
              className={`px-3 py-1 rounded-lg transition-colors ${activeRange === 'day' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}`}
            >
              Hourly
            </button>
            <button
              onClick={() => setActiveRange('week')}
              className={`px-3 py-1 rounded-lg transition-colors ${activeRange === 'week' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}`}
            >
              Weekly
            </button>
            <button
              onClick={() => setActiveRange('month')}
              className={`px-3 py-1 rounded-lg transition-colors ${activeRange === 'month' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'}`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Clean SVG Area & Bar Visualization */}
        <div className="pt-4 border-t border-slate-100 space-y-6">
          <div className="grid grid-cols-7 gap-3 sm:gap-6 items-end h-56 pb-2 border-b border-slate-100">
            {REVENUE_TIMELINE.map((r, i) => {
              const heightRatio = (r.revenue / 52000) * 100;
              return (
                <div key={i} className="flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] font-mono font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {formatCurrency(r.revenue)}
                  </span>

                  <div className="w-full max-w-[48px] bg-slate-100 rounded-t-xl h-full flex flex-col justify-end overflow-hidden">
                    <div
                      className="w-full bg-slate-900 group-hover:bg-[#BE3B60] transition-all duration-300 rounded-t-xl"
                      style={{ height: `${heightRatio}%` }}
                    />
                  </div>

                  <span className="text-xs font-bold text-slate-700">{r.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Top Selling Products & Category Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Selling Products */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
          <h3 className="font-playfair text-lg font-bold text-slate-900">
            Top Performing Fashion SKUs
          </h3>

          <div className="divide-y divide-slate-100">
            {topSelling.map((p, idx) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-slate-400">0{idx + 1}</span>
                  <div className="w-10 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <ImageWithFallback src={p.image} alt={p.name} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{p.name}</h4>
                    <span className="text-[11px] text-slate-400">{p.category}</span>
                  </div>
                </div>

                <div className="text-right font-mono text-xs">
                  <div className="font-bold text-slate-900">{formatCurrency(p.price * p.salesCount)}</div>
                  <div className="text-[11px] text-slate-500">{p.salesCount} units sold</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Categories Breakdown */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
          <h3 className="font-playfair text-lg font-bold text-slate-900">
            Category Contribution
          </h3>

          <div className="space-y-3">
            {CATEGORY_METRICS.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-800">{cat.name}</span>
                  <span className="font-mono text-slate-900 font-bold">{formatCurrency(cat.revenue)} ({cat.share}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${cat.share}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
