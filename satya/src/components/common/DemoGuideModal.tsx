import React from 'react';
import { X, CheckCircle, ChevronRight, Sparkles, Award } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface DemoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoGuideModal: React.FC<DemoGuideModalProps> = ({ isOpen, onClose }) => {
  const { setActiveTab } = useStore();

  if (!isOpen) return null;

  const steps = [
    {
      step: 1,
      title: 'Open Dashboard',
      desc: 'View executive KPI statistics, low stock warnings, and recent order stream.',
      tab: 'dashboard'
    },
    {
      step: 2,
      title: 'Show Revenue & Order Statistics',
      desc: 'Verify Top 4 Cards: 128 Products, 2,486 Stock, 86 Orders, ₹1,84,650 Revenue.',
      tab: 'dashboard'
    },
    {
      step: 3,
      title: 'Open Inventory',
      desc: 'Browse 12+ fashion items with category filters and stock health badges.',
      tab: 'inventory'
    },
    {
      step: 4,
      title: 'Show Low-Stock Product',
      desc: 'Notice "Satin Party Dress" (4 units left) and "Heels" (Out of stock). Test stock update.',
      tab: 'inventory'
    },
    {
      step: 5,
      title: 'Open Smart Advisor',
      desc: 'The key Hackathon differentiator: Rule-Based Smart Recommendation engine.',
      tab: 'advisor'
    },
    {
      step: 6,
      title: 'Execute Restock & Directives',
      desc: 'Click "Restock Recommended Units" or "Move to Spotlight" and observe 1-click execution.',
      tab: 'advisor'
    },
    {
      step: 7,
      title: 'Open Orders',
      desc: 'Review customer orders queue (ORD-8421 to ORD-8432) with visible item thumbnails.',
      tab: 'orders'
    },
    {
      step: 8,
      title: 'Update an Order Status',
      desc: 'Change an order from "Processing" to "Shipped" or "Delivered" with instant update.',
      tab: 'orders'
    },
    {
      step: 9,
      title: 'Open Analytics',
      desc: 'Examine Revenue Growth (+24.8%), Order Growth (+18.2%), and Inventory Turnover (4.2x).',
      tab: 'analytics'
    },
    {
      step: 10,
      title: 'Inspect Best-Selling Category',
      desc: 'Review "Dresses" taking 42% market share (₹77,553 GMV) followed by Sarees (22%).',
      tab: 'sales'
    },
    {
      step: 11,
      title: 'Return to Dashboard',
      desc: 'Confirm live numbers, quick restock actions, and updated metrics.',
      tab: 'dashboard'
    },
    {
      step: 12,
      title: 'Spotlight Business Insight',
      desc: '"Floral Midi Dress sales increased 28% this week." LUXORA delivers smarter fashion decisions!',
      tab: 'dashboard'
    }
  ];

  const handleGoToStep = (tab: string) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[88vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-[#BE3B60] text-white flex items-center justify-center shadow-xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-rose-600">
                Hackathon Presentation Flow
              </div>
              <h3 className="font-playfair text-xl font-bold text-slate-900">
                12-Step Evaluation Script
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Intro */}
        <p className="text-xs text-slate-600 leading-relaxed">
          Follow this 12-step sequence to showcase how <strong>LUXORA</strong> solves fashion retail inventory bottlenecks, predicts restocking needs, and unlocks cross-sell revenue:
        </p>

        {/* Steps List */}
        <div className="space-y-2.5">
          {steps.map((item) => (
            <div
              key={item.step}
              onClick={() => handleGoToStep(item.tab)}
              className="p-3.5 rounded-2xl border border-slate-200/90 hover:border-rose-400 hover:bg-rose-50/30 transition-all cursor-pointer flex items-center justify-between gap-3 group"
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-[#D4AF37] text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-rose-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 group-hover:text-rose-600 shrink-0">
                <span className="capitalize text-[11px] font-mono">{item.tab}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
          <span className="text-slate-400 italic">"Where fashion meets smarter business."</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-rose-600 text-white rounded-xl font-bold uppercase tracking-wider"
          >
            Start Demo
          </button>
        </div>
      </div>
    </div>
  );
};
