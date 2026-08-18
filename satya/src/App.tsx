import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { DashboardView } from './components/dashboard/DashboardView';
import { ProductsView } from './components/products/ProductsView';
import { InventoryView } from './components/inventory/InventoryView';
import { OrdersView } from './components/orders/OrdersView';
import { CustomersView } from './components/customers/CustomersView';
import { SalesView } from './components/sales/SalesView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { SmartAdvisorView } from './components/advisor/SmartAdvisorView';
import { SettingsView } from './components/settings/SettingsView';
import { AddProductModal } from './components/products/AddProductModal';
import { DemoGuideModal } from './components/common/DemoGuideModal';
import { ToastContainer } from './components/common/ToastContainer';

const MainLayout: React.FC = () => {
  const { activeTab } = useStore();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col lg:flex-row">
      
      {/* Left Sidebar */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onOpenDemoGuide={() => setIsDemoGuideOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopBar
          onOpenMobileMenu={() => setMobileSidebarOpen(true)}
          onOpenQuickAdd={() => setIsAddModalOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-16">
          {activeTab === 'dashboard' && (
            <DashboardView onOpenAddProduct={() => setIsAddModalOpen(true)} />
          )}
          {activeTab === 'products' && (
            <ProductsView onOpenAddModal={() => setIsAddModalOpen(true)} />
          )}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'orders' && <OrdersView />}
          {activeTab === 'customers' && <CustomersView />}
          {activeTab === 'sales' && <SalesView />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'advisor' && <SmartAdvisorView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Modals & Overlays */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <DemoGuideModal
        isOpen={isDemoGuideOpen}
        onClose={() => setIsDemoGuideOpen(false)}
      />

      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
}

export default App;
