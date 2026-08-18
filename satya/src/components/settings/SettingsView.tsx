import React, { useState } from 'react';
import {
  Settings,
  Store,
  RotateCcw,
  ShieldAlert,
  Bell,
  Save,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const SettingsView: React.FC = () => {
  const { currency, setCurrency, resetToDemoData, addToast } = useStore();

  const [storeName, setStoreName] = useState('LUXORA Haute Couture & Ready-to-Wear');
  const [storeEmail, setStoreEmail] = useState('concierge@luxorafashion.com');
  const [storePhone, setStorePhone] = useState('+91 22 6789 0000');
  const [autoRestockThreshold, setAutoRestockThreshold] = useState('10');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Store configuration saved successfully.', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
          Store & System Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Configure business parameters, regional currencies, buffer triggers, and demo environments.
        </p>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs space-y-6 text-xs">
        
        <div className="border-b border-slate-100 pb-5">
          <h3 className="font-playfair text-base font-bold text-slate-900 mb-1">
            Store Identity & Profile
          </h3>
          <p className="text-slate-500 text-[11px]">Commercial store name displayed on invoices and receipts.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Store Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Support Email</label>
              <input
                type="email"
                value={storeEmail}
                onChange={(e) => setStoreEmail(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>
        </div>

        {/* Currency & Localization */}
        <div className="border-b border-slate-100 pb-5">
          <h3 className="font-playfair text-base font-bold text-slate-900 mb-1">
            Currency & Regional Formatting
          </h3>
          <p className="text-slate-500 text-[11px]">Select the primary currency for checkout and analytics calculations.</p>

          <div className="flex gap-3 mt-3">
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={`px-4 py-2.5 rounded-xl font-bold border transition-colors cursor-pointer ${
                currency === 'INR'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Indian Rupee (₹ INR)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-4 py-2.5 rounded-xl font-bold border transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              US Dollar ($ USD)
            </button>
          </div>
        </div>

        {/* Inventory Buffer Threshold */}
        <div className="border-b border-slate-100 pb-5">
          <h3 className="font-playfair text-base font-bold text-slate-900 mb-1">
            Automated Low-Stock Safety Threshold
          </h3>
          <p className="text-slate-500 text-[11px]">System flags any SKU reaching or falling below this quantity.</p>

          <div className="max-w-xs mt-3">
            <input
              type="number"
              value={autoRestockThreshold}
              onChange={(e) => setAutoRestockThreshold(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-slate-900 hover:bg-rose-600 text-white font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </form>

      {/* Hackathon Demo Reset Environment Card */}
      <div className="bg-rose-50/50 rounded-3xl p-6 sm:p-8 border border-rose-200/90 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-rose-600" />
          <h3 className="font-playfair text-lg font-bold text-slate-900">
            Hackathon Demo Environment Control
          </h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Restore all products, orders, inventory buffers, and Smart Advisor triggers to the pristine demo dataset. Useful for resetting state before judge presentations.
        </p>

        <button
          onClick={resetToDemoData}
          className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset All Demo Data to Default</span>
        </button>
      </div>
    </div>
  );
};
