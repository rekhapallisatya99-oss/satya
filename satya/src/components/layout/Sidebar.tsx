import React from 'react';
import {
  LayoutDashboard,
  Shirt,
  Boxes,
  ShoppingBag,
  Users,
  TrendingUp,
  BarChart3,
  Sparkles,
  Settings,
  HelpCircle,
  X,
  Store
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  onOpenDemoGuide: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen = false,
  onCloseMobile,
  onOpenDemoGuide
}) => {
  const { activeTab, setActiveTab, stats, orders, smartRecommendations } = useStore();

  const pendingOrdersCount = orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
  const criticalRecsCount = smartRecommendations.length;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Shirt, badge: stats.totalProducts },
    { 
      id: 'inventory', 
      label: 'Inventory', 
      icon: Boxes, 
      badge: stats.lowStockCount > 0 ? `${stats.lowStockCount} Low` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    },
    { 
      id: 'orders', 
      label: 'Orders', 
      icon: ShoppingBag, 
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
      badgeColor: 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
    },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'sales', label: 'Sales', icon: TrendingUp },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { 
      id: 'advisor', 
      label: 'Smart Advisor', 
      icon: Sparkles, 
      badge: 'Smart Engine',
      badgeColor: 'bg-[#D4AF37]/20 text-[#F5DEB3] border border-[#D4AF37]/40 font-bold',
      isHighlight: true
    },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-screen w-72 bg-[#0F172A] text-slate-200 border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top: Brand & Logo */}
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#BE3B60] to-[#8E1A3D] text-white flex items-center justify-center shadow-lg shadow-rose-950/50">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-playfair text-xl font-bold tracking-[0.14em] text-white">
                    LUXORA
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                  Smart Fashion Store ERP
                </div>
              </div>
            </div>

            {/* Mobile Close Button */}
            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="p-3.5 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)]">
            <div className="px-3 py-2 text-[10px] uppercase font-bold tracking-widest text-slate-500">
              Management Suite
            </div>

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-rose-600/15 text-rose-300 border border-rose-500/30 shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-rose-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.badgeColor || 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom: Tagline & Hackathon Demo Guide Trigger */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 space-y-3">
          <button
            onClick={onOpenDemoGuide}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-transparent border border-amber-500/30 hover:border-amber-400 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs group"
          >
            <HelpCircle className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
            <span>Hackathon Demo Guide</span>
          </button>

          <div className="text-[11px] text-slate-400 text-center font-cormorant italic">
            "Manage Fashion. Understand Sales. Make Smarter Decisions."
          </div>
        </div>
      </aside>
    </>
  );
};
