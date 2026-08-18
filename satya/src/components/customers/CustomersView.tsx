import React, { useState, useMemo } from 'react';
import {
  Search,
  Users,
  Star,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Calendar,
  X,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CustomerItem } from '../../data/mockStoreData';

export const CustomersView: React.FC = () => {
  const { customers, orders, formatCurrency, searchQuery, setSearchQuery } = useStore();

  const [selectedCustomer, setSelectedCustomer] = useState<CustomerItem | null>(null);
  const [filterVIPOnly, setFilterVIPOnly] = useState<boolean>(false);

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.city.toLowerCase().includes(searchQuery.toLowerCase());

      const matchVIP = !filterVIPOnly || c.status === 'VIP';

      return matchSearch && matchVIP;
    });
  }, [customers, searchQuery, filterVIPOnly]);

  const customerOrders = useMemo(() => {
    if (!selectedCustomer) return [];
    return orders.filter(o => o.customerName === selectedCustomer.name);
  }, [orders, selectedCustomer]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Customer Relationship Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Client cohort analytics, lifetime value tracking, and personalized merchandising profiles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setFilterVIPOnly(!filterVIPOnly)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
              filterVIPOnly
                ? 'bg-[#BE3B60] text-white border-[#BE3B60]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {filterVIPOnly ? 'Showing VIP Clients' : 'Filter VIP Clients'}
          </button>
        </div>
      </div>

      {/* 2. Search & Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        <div className="sm:col-span-8 bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search customer by name, email, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:bg-white focus:border-rose-500"
            />
          </div>
        </div>

        <div className="sm:col-span-4 bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-around text-center">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">Total Clients</div>
            <div className="text-lg font-bold font-playfair text-slate-900">{customers.length}</div>
          </div>
          <div className="w-px h-8 bg-slate-200" />
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">VIP Cohort</div>
            <div className="text-lg font-bold font-playfair text-rose-600">
              {customers.filter(c => c.status === 'VIP').length}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Customers Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Contact Email</th>
                <th className="py-3.5 px-4">City</th>
                <th className="py-3.5 px-4">Total Orders</th>
                <th className="py-3.5 px-4">Lifetime Spent</th>
                <th className="py-3.5 px-4">Last Order</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCustomers.map((cust) => (
                <tr
                  key={cust.id}
                  onClick={() => setSelectedCustomer(cust)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  {/* Customer Avatar & Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 text-[#D4AF37] font-playfair font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                        {cust.avatar}
                      </div>
                      <div>
                        <h4 className="font-playfair font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                          {cust.name}
                        </h4>
                        <span className="text-[11px] text-slate-400 font-mono">ID: {cust.id}</span>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-4 text-slate-600">
                    {cust.email}
                  </td>

                  {/* City */}
                  <td className="py-3.5 px-4 text-slate-700 font-medium">
                    {cust.city}
                  </td>

                  {/* Orders */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    {cust.totalOrders} orders
                  </td>

                  {/* Total Spent */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    {formatCurrency(cust.totalSpent)}
                  </td>

                  {/* Last Order */}
                  <td className="py-3.5 px-4 text-slate-500">
                    {cust.lastOrderDate}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        cust.status === 'VIP'
                          ? 'bg-[#D4AF37]/20 text-amber-900 border border-[#D4AF37]/40'
                          : cust.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {cust.status}
                    </span>
                  </td>

                  {/* Arrow Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button className="p-1.5 rounded-lg text-slate-400 group-hover:text-slate-900">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Customer Detail Slide-Over Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 text-[#D4AF37] font-playfair text-base font-bold flex items-center justify-center shadow-xs">
                  {selectedCustomer.avatar}
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-bold text-slate-900">
                    {selectedCustomer.name}
                  </h3>
                  <span className="text-xs text-rose-600 font-semibold">
                    {selectedCustomer.status} Tier Member • Preferred: {selectedCustomer.preferredCategory}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-400">Lifetime Spend</div>
                <div className="text-lg font-bold font-mono text-slate-900 mt-0.5">
                  {formatCurrency(selectedCustomer.totalSpent)}
                </div>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-400">Total Purchases</div>
                <div className="text-lg font-bold font-mono text-slate-900 mt-0.5">
                  {selectedCustomer.totalOrders} Orders
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{selectedCustomer.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{selectedCustomer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>{selectedCustomer.city}, India</span>
              </div>
            </div>

            {/* Customer Order History Summary */}
            <div className="space-y-2 text-xs">
              <div className="font-bold uppercase tracking-wider text-slate-500">
                Recent Orders by {selectedCustomer.name}
              </div>

              {customerOrders.length === 0 ? (
                <div className="p-3 bg-slate-50 rounded-xl text-slate-500 italic">
                  Historical orders archived in master ERP ledger.
                </div>
              ) : (
                customerOrders.map(ord => (
                  <div key={ord.id} className="p-3 rounded-xl border border-slate-200 bg-white flex justify-between items-center">
                    <div>
                      <div className="font-mono font-bold text-slate-900">{ord.id}</div>
                      <div className="text-[11px] text-slate-500">{ord.productName} ({ord.date})</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-slate-900">{formatCurrency(ord.amount)}</div>
                      <span className="text-[10px] text-emerald-700 font-semibold">{ord.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={() => setSelectedCustomer(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Close Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
