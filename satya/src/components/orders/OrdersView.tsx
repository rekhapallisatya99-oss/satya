import React, { useState, useMemo } from 'react';
import {
  Search,
  ShoppingBag,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  Truck,
  Package,
  XCircle,
  X,
  MapPin,
  Phone,
  Mail,
  CreditCard
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { OrderItem } from '../../data/mockStoreData';
import { ImageWithFallback } from '../common/ImageWithFallback';

export const OrdersView: React.FC = () => {
  const { orders, updateOrderStatus, formatCurrency, searchQuery, setSearchQuery } = useStore();

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);

  const statuses: ('All' | OrderItem['status'])[] = [
    'All',
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Delivered',
    'Cancelled'
  ];

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerPhone.includes(searchQuery);

      const matchStatus = statusFilter === 'All' || o.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Order Fulfillment Queue
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Process incoming orders, dispatch shipments, and track client fulfillment lifecycles.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
          <span>Total Pipeline:</span>
          <span className="text-rose-600">{orders.length} Orders</span>
        </div>
      </div>

      {/* 2. Filters & Status Tabs */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4">
        
        {/* Status Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {statuses.map((st) => {
            const count = st === 'All' ? orders.length : orders.filter(o => o.status === st).length;
            const isSelected = statusFilter === st;

            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{st}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Order ID (#ORD-8421), customer name, or product..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:bg-white focus:border-rose-500"
          />
        </div>
      </div>

      {/* 3. Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Product & Image</th>
                <th className="py-3.5 px-4">Qty</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Status & Update</th>
                <th className="py-3.5 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50 transition-colors">
                  
                  {/* Order ID */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    {ord.id}
                  </td>

                  {/* Date & Time */}
                  <td className="py-3.5 px-4 text-slate-500">
                    <div className="font-medium text-slate-700">{ord.date}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{ord.time}</div>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{ord.customerName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{ord.customerPhone}</div>
                  </td>

                  {/* Product & Image */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                        <ImageWithFallback src={ord.productImage} alt={ord.productName} />
                      </div>
                      <span className="font-playfair font-bold text-slate-900 line-clamp-1 max-w-[160px]">
                        {ord.productName}
                      </span>
                    </div>
                  </td>

                  {/* Qty */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                    x{ord.quantity}
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    {formatCurrency(ord.amount)}
                  </td>

                  {/* Payment */}
                  <td className="py-3.5 px-4">
                    <span className="text-slate-600 font-medium">{ord.paymentMethod}</span>
                  </td>

                  {/* Status Dropdown Selector */}
                  <td className="py-3.5 px-4">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderItem['status'])}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold outline-none cursor-pointer border ${
                        ord.status === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : ord.status === 'Shipped'
                          ? 'bg-sky-50 text-sky-800 border-sky-300'
                          : ord.status === 'Processing'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : ord.status === 'Confirmed'
                          ? 'bg-purple-50 text-purple-800 border-purple-300'
                          : ord.status === 'Cancelled'
                          ? 'bg-rose-50 text-rose-800 border-rose-300'
                          : 'bg-slate-100 text-slate-800 border-slate-300'
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  {/* View Details Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(ord)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      title="View Order Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-rose-600">
                  Order Invoice
                </div>
                <h3 className="font-playfair text-xl font-bold text-slate-900">
                  {selectedOrder.id}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product Summary Row */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex gap-4 items-center">
              <div className="w-16 h-20 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                <ImageWithFallback src={selectedOrder.productImage} alt={selectedOrder.productName} />
              </div>
              <div className="space-y-1">
                <h4 className="font-playfair text-sm font-bold text-slate-900">
                  {selectedOrder.productName}
                </h4>
                <div className="text-xs text-slate-500 font-mono">
                  Quantity: {selectedOrder.quantity} unit(s) • Total: {formatCurrency(selectedOrder.amount)}
                </div>
                <div className="text-xs text-slate-500">
                  Payment: <strong>{selectedOrder.paymentMethod}</strong> (Captured)
                </div>
              </div>
            </div>

            {/* Customer & Shipping Details */}
            <div className="space-y-3 text-xs">
              <div className="font-bold uppercase tracking-wider text-slate-500">
                Customer & Delivery Logistics
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 text-slate-700">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <span>{selectedOrder.customerName}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedOrder.customerEmail}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedOrder.customerPhone}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-600 pt-1 border-t border-slate-100">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{selectedOrder.shippingAddress}</span>
                </div>
              </div>
            </div>

            {/* Quick Status Update inside Modal */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold text-slate-700">Update Status:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    updateOrderStatus(selectedOrder.id, 'Shipped');
                    setSelectedOrder({ ...selectedOrder, status: 'Shipped' });
                  }}
                  className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold uppercase"
                >
                  Mark Shipped
                </button>
                <button
                  onClick={() => {
                    updateOrderStatus(selectedOrder.id, 'Delivered');
                    setSelectedOrder({ ...selectedOrder, status: 'Delivered' });
                  }}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold uppercase"
                >
                  Mark Delivered
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
