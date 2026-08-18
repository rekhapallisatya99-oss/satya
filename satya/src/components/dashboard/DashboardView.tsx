import React, { useState } from 'react';
import {
  Shirt,
  Boxes,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
  Plus,
  ArrowRight,
  Eye,
  CheckCircle2,
  Clock,
  Package,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORY_METRICS, REVENUE_TIMELINE } from '../../data/mockStoreData';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface DashboardViewProps {
  onOpenAddProduct: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onOpenAddProduct }) => {
  const {
    stats,
    products,
    orders,
    setActiveTab,
    updateStock,
    updateOrderStatus,
    formatCurrency,
    smartRecommendations,
    executeRecommendation
  } = useStore();

  const [timeRange, setTimeRange] = useState<'7days' | '30days'>('7days');

  const lowStockItems = products.filter(p => p.status === 'LOW STOCK' || p.status === 'OUT OF STOCK');
  const recentOrders = orders.slice(0, 5);
  const topSellingProducts = [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4);

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* 1. Page Header & Quick Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Store Operations Hub</span>
          </div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Store Performance Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time sales tracking, automated inventory alerts, and smart algorithmic recommendations.
          </p>
        </div>

        {/* Quick Actions Action Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenAddProduct}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            Update Inventory
          </button>

          <button
            onClick={() => setActiveTab('advisor')}
            className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/15 to-rose-500/15 border border-amber-500/30 hover:border-amber-500 text-slate-900 text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Smart Advisor</span>
          </button>
        </div>
      </div>

      {/* 2. Top 4 Required Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Stat 1: TOTAL PRODUCTS */}
        <div 
          onClick={() => setActiveTab('products')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              TOTAL PRODUCTS
            </span>
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Shirt className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-playfair text-3xl font-bold text-slate-900">
              128
            </span>
            <span className="text-xs text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +12 Active
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Across 7 curated fashion categories
          </div>
        </div>

        {/* Stat 2: TOTAL STOCK */}
        <div 
          onClick={() => setActiveTab('inventory')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              TOTAL STOCK
            </span>
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Boxes className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-playfair text-3xl font-bold text-slate-900">
              2,486
            </span>
            <span className="text-xs text-amber-600 font-semibold flex items-center">
              {stats.lowStockCount} Low Alert
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Warehouse fulfillment rate: 97.4%
          </div>
        </div>

        {/* Stat 3: TODAY'S ORDERS */}
        <div 
          onClick={() => setActiveTab('orders')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              TODAY'S ORDERS
            </span>
            <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-playfair text-3xl font-bold text-slate-900">
              86
            </span>
            <span className="text-xs text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +18.4%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Avg fulfillment dispatch: 4.2 hrs
          </div>
        </div>

        {/* Stat 4: TOTAL REVENUE */}
        <div 
          onClick={() => setActiveTab('sales')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              TOTAL REVENUE
            </span>
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-[#D4AF37] group-hover:text-white transition-colors">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
              {formatCurrency(184650)}
            </span>
            <span className="text-xs text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +24.8%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Net GMV across online & retail store
          </div>
        </div>
      </div>

      {/* 3. SMART BUSINESS INSIGHT Spotlight Banner (Main Hackathon Accent) */}
      <div className="relative rounded-2xl bg-gradient-to-r from-slate-900 via-[#1E1B24] to-[#2B1B26] p-5 sm:p-6 text-white shadow-xl border border-rose-950/40 flex flex-col md:flex-row md:items-center justify-between gap-5 overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-start gap-4 z-10">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center shrink-0 shadow-inner">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/15 border border-[#D4AF37]/30">
                Rule-Based Smart Business Insight
              </span>
              <span className="text-[11px] text-slate-400">Calculated just now</span>
            </div>
            <h3 className="font-playfair text-lg sm:text-xl font-bold text-white">
              "Floral Midi Dress sales increased 28% this week."
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              High purchase velocity detected from organic social traffic. Moving this SKU to Featured Collection is projected to yield +18% additional weekly revenue.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 z-10 shrink-0">
          <button
            onClick={() => setActiveTab('advisor')}
            className="px-5 py-2.5 rounded-xl bg-[#BE3B60] hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <span>Open Smart Advisor</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4. Main Analytics & Operational Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: SALES OVERVIEW (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-playfair text-lg font-bold text-slate-900">
                Sales & Revenue Overview
              </h3>
              <p className="text-xs text-slate-500">
                7-day daily revenue cadence vs order fulfillment count
              </p>
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setTimeRange('7days')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  timeRange === '7days' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                }`}
              >
                7 Days
              </button>
              <button
                onClick={() => setTimeRange('30days')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  timeRange === '30days' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                }`}
              >
                30 Days
              </button>
            </div>
          </div>

          {/* Clean High-Precision Visual Chart Bars */}
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 border-b border-slate-100 pb-3">
              {REVENUE_TIMELINE.map((item, idx) => {
                const heightPercent = Math.round((item.revenue / 52000) * 100);

                return (
                  <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                    <div className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-mono font-bold">
                      {formatCurrency(item.revenue)}
                    </div>
                    
                    <div className="w-full max-w-[36px] bg-slate-100 rounded-t-lg relative flex flex-col justify-end overflow-hidden h-full">
                      <div
                        className="w-full bg-gradient-to-t from-slate-900 to-rose-600 rounded-t-lg transition-all duration-500 group-hover:from-rose-700 group-hover:to-rose-500"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>

                    <span className="text-xs font-bold text-slate-600">{item.day}</span>
                  </div>
                );
              })}
            </div>

            {/* Metric Summary Tickers */}
            <div className="grid grid-cols-3 gap-4 pt-2 text-center">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-slate-400">Peak Day</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">Sunday (₹52,000)</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-slate-400">Weekly Avg</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">₹34,257 / day</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-slate-400">Conversion Rate</div>
                <div className="text-sm font-bold text-emerald-600 mt-0.5 font-mono">3.82% (+0.4%)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: LOW STOCK ALERTS & QUICK RESTOCK (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h3 className="font-playfair text-lg font-bold text-slate-900">
                  Low Stock Alerts
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('inventory')}
                className="text-xs text-rose-600 hover:text-rose-700 font-bold uppercase tracking-wider"
              >
                View All ({lowStockItems.length})
              </button>
            </div>

            <div className="space-y-3 mt-3">
              {lowStockItems.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/80 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-14 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                      <ImageWithFallback src={item.image} alt={item.name} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="text-[11px] text-slate-500 font-mono">
                        SKU: {item.sku}
                      </div>
                      <div className="text-[11px] font-bold text-amber-700 mt-0.5">
                        Stock: {item.stock} / Reorder: {item.reorderLevel}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => updateStock(item.id, item.reorderLevel * 2)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-rose-600 text-white text-[11px] font-bold uppercase tracking-wider rounded-lg transition-colors shadow-2xs shrink-0 cursor-pointer"
                  >
                    Restock
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span>Automated replenishment rule enabled.</span>
            <button
              onClick={() => setActiveTab('advisor')}
              className="text-rose-600 font-bold hover:underline"
            >
              Smart Advisor →
            </button>
          </div>
        </div>
      </div>

      {/* 5. Recent Orders & Top Selling Products Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Orders Table (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-playfair text-lg font-bold text-slate-900">
                Recent Customer Orders
              </h3>
              <p className="text-xs text-slate-500">Live order queue with instant status triage</p>
            </div>

            <button
              onClick={() => setActiveTab('orders')}
              className="text-xs text-rose-600 hover:text-rose-700 font-bold uppercase tracking-wider"
            >
              View All Orders →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-2.5">Order ID</th>
                  <th className="pb-2.5">Customer</th>
                  <th className="pb-2.5">Product</th>
                  <th className="pb-2.5">Amount</th>
                  <th className="pb-2.5">Status</th>
                  <th className="pb-2.5 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 font-mono font-bold text-slate-900">{ord.id}</td>
                    <td className="py-3 font-medium text-slate-700">{ord.customerName}</td>
                    <td className="py-3 text-slate-600">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-8 rounded bg-slate-100 overflow-hidden shrink-0">
                          <ImageWithFallback src={ord.productImage} alt={ord.productName} />
                        </div>
                        <span className="truncate max-w-[140px]">{ord.productName}</span>
                      </div>
                    </td>
                    <td className="py-3 font-mono font-bold text-slate-900">
                      {formatCurrency(ord.amount)}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : ord.status === 'Shipped'
                            ? 'bg-sky-50 text-sky-700 border border-sky-200'
                            : ord.status === 'Processing'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : ord.status === 'Cancelled'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      {ord.status === 'Processing' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'Shipped')}
                          className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase transition-colors"
                        >
                          Ship Now
                        </button>
                      )}
                      {ord.status === 'Confirmed' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'Processing')}
                          className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold uppercase transition-colors"
                        >
                          Process
                        </button>
                      )}
                      {ord.status === 'Shipped' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'Delivered')}
                          className="px-2 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-bold uppercase transition-colors"
                        >
                          Mark Delivered
                        </button>
                      )}
                      {ord.status === 'Delivered' && (
                        <span className="text-[10px] text-slate-400">Completed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Products (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-playfair text-lg font-bold text-slate-900">
              Top Selling Styles
            </h3>
            <span className="text-[11px] text-slate-400">By units sold</span>
          </div>

          <div className="space-y-3.5">
            {topSellingProducts.map((prod, index) => (
              <div key={prod.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-5 font-mono text-xs font-bold text-slate-400">
                    0{index + 1}
                  </span>
                  <div className="w-10 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <ImageWithFallback src={prod.image} alt={prod.name} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                      {prod.name}
                    </h4>
                    <span className="text-[11px] text-slate-500">{prod.category}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-slate-900">
                    {prod.salesCount} sold
                  </div>
                  <div className="text-[10px] text-emerald-600 font-semibold">
                    +{prod.weeklyGrowthPercent}% wk
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('products')}
            className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Manage Product Catalog
          </button>
        </div>
      </div>

      {/* 6. Category Performance Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-playfair text-lg font-bold text-slate-900">
              Category Performance & Revenue Share
            </h3>
            <p className="text-xs text-slate-500">Gross merchandizing value breakdown across apparel and accessories</p>
          </div>
          <span className="text-xs font-bold text-slate-900 font-mono">
            Total GMV: {formatCurrency(184650)}
          </span>
        </div>

        {/* Stacked Percentage Bar */}
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex">
          {CATEGORY_METRICS.map((cat) => (
            <div
              key={cat.name}
              style={{ width: `${cat.share}%`, backgroundColor: cat.color }}
              title={`${cat.name}: ${cat.share}% (${formatCurrency(cat.revenue)})`}
              className="h-full transition-all hover:opacity-85"
            />
          ))}
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {CATEGORY_METRICS.map((cat) => (
            <div key={cat.name} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-xs font-bold text-slate-900">{cat.name}</span>
              </div>
              <div className="flex justify-between items-baseline mt-1 font-mono text-xs">
                <span className="font-bold text-slate-700">{cat.share}%</span>
                <span className="text-[10px] text-slate-400">{formatCurrency(cat.revenue)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
