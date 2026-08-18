import React, { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Clock,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Zap,
  Info,
  ShieldAlert,
  Percent,
  Layers,
  Check
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartRecommendation } from '../../data/mockStoreData';

export const SmartAdvisorView: React.FC = () => {
  const {
    smartRecommendations,
    executeRecommendation,
    products,
    formatCurrency,
    setActiveTab
  } = useStore();

  const [executedIds, setExecutedIds] = useState<string[]>([]);

  const handleAction = (rec: SmartRecommendation) => {
    executeRecommendation(rec.id);
    setExecutedIds(prev => [...prev, rec.id]);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      
      {/* 1. Feature Banner & Hackathon Explainer */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-[#161B26] to-[#251824] p-6 sm:p-8 text-white border border-rose-950/60 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5DEB3] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>RULE-BASED SMART RECOMMENDATION ENGINE</span>
          </div>

          <h1 className="font-playfair text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Smart Merchandising & Inventory Advisor
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Autonomous decision intelligence analyzing live inventory buffers, sales velocities, and customer affinity baskets to generate actionable operational directives.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" /> 4 Active Business Directives
            </span>
            <span>•</span>
            <span className="text-amber-300">Deterministic Rule Engine</span>
            <span>•</span>
            <span className="text-rose-300">1-Click Operational Dispatch</span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Rule Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {smartRecommendations.map((rec) => {
          const isExecuted = executedIds.includes(rec.id);

          return (
            <div
              key={rec.id}
              className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm ${
                rec.type === 'LOW_STOCK'
                  ? 'bg-amber-50/40 border-amber-200/90 hover:border-amber-400'
                  : rec.type === 'FAST_SELLER'
                  ? 'bg-emerald-50/40 border-emerald-200/90 hover:border-emerald-400'
                  : rec.type === 'SLOW_MOVING'
                  ? 'bg-rose-50/40 border-rose-200/90 hover:border-rose-400'
                  : 'bg-indigo-50/40 border-indigo-200/90 hover:border-indigo-400'
              }`}
            >
              {/* Card Top: Type & Metric */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {rec.type === 'LOW_STOCK' && (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-900 border border-amber-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        LOW STOCK
                      </span>
                    )}
                    {rec.type === 'FAST_SELLER' && (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-900 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        FAST SELLER
                      </span>
                    )}
                    {rec.type === 'SLOW_MOVING' && (
                      <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-900 border border-rose-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-rose-600" />
                        SLOW MOVING
                      </span>
                    )}
                    {rec.type === 'CUSTOMER_INSIGHT' && (
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-900 border border-indigo-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        CUSTOMER INSIGHT
                      </span>
                    )}
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      {rec.metricLabel}
                    </span>
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {rec.metricValue}
                    </span>
                  </div>
                </div>

                {/* Target Product */}
                <div>
                  <h3 className="font-playfair text-xl font-bold text-slate-900">
                    {rec.targetProduct}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {rec.description}
                  </p>
                </div>

                {/* Recommendation Box */}
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-2xs space-y-1.5">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    RECOMMENDATION:
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900">
                    "{rec.recommendation}"
                  </div>
                  <div className="text-[11px] font-mono text-emerald-700 font-semibold pt-1">
                    Impact: {rec.impactScore}
                  </div>
                </div>
              </div>

              {/* Card Footer: Action Button */}
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 font-mono">
                  Rule Trigger #RT-{rec.id.slice(0, 6)}
                </span>

                {isExecuted ? (
                  <button
                    disabled
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 opacity-90 shadow-xs"
                  >
                    <Check className="w-4 h-4" />
                    <span>Directive Applied</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleAction(rec)}
                    className={`px-4 py-2.5 rounded-xl text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm hover:scale-[1.02] cursor-pointer ${
                      rec.type === 'LOW_STOCK'
                        ? 'bg-amber-700 hover:bg-amber-800'
                        : rec.type === 'FAST_SELLER'
                        ? 'bg-emerald-700 hover:bg-emerald-800'
                        : rec.type === 'SLOW_MOVING'
                        ? 'bg-rose-700 hover:bg-rose-800'
                        : 'bg-slate-900 hover:bg-[#BE3B60]'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>
                      {rec.actionType === 'RESTOCK' && 'Restock Recommended Units'}
                      {rec.actionType === 'FEATURE' && 'Move to Featured Spotlight'}
                      {rec.actionType === 'DISCOUNT' && 'Apply 10% Flash Discount'}
                      {rec.actionType === 'BUNDLE' && 'Create Party Look Bundle'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Algorithmic Rule Logic Transparency Panel (Hackathon Quality Assurance) */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-slate-500" />
          <h3 className="font-playfair text-lg font-bold text-slate-900">
            Rule-Based Decision Logic Architecture
          </h3>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          The LUXORA recommendation engine executes deterministic heuristics across in-memory catalog data on every stock or sales update:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs space-y-1">
            <div className="font-mono font-bold text-amber-700">1. Buffer Depletion Rule</div>
            <p className="text-[11px] text-slate-600">
              Triggers when <code className="bg-slate-200 px-1 rounded">Stock &le; ReorderPoint</code>. Computes required replenishment unit delta.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs space-y-1">
            <div className="font-mono font-bold text-emerald-700">2. Velocity Surge Rule</div>
            <p className="text-[11px] text-slate-600">
              Triggers when <code className="bg-slate-200 px-1 rounded">Growth &ge; +20%</code>. Flags merchandise for home spotlight placement.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs space-y-1">
            <div className="font-mono font-bold text-rose-700">3. Stagnant Capital Rule</div>
            <p className="text-[11px] text-slate-600">
              Triggers when stock &gt; 30 with negative sales velocity. Recommends price elasticity discount.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs space-y-1">
            <div className="font-mono font-bold text-indigo-700">4. Affinity Basket Rule</div>
            <p className="text-[11px] text-slate-600">
              Identifies co-occurring categories (Dresses + Bags) across 68% of checkouts to formulate bundle discounts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
