import React, { useState, useMemo } from 'react';
import {
  Search,
  Boxes,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  RotateCcw,
  Sparkles,
  ArrowUpDown,
  X
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductItem } from '../../data/mockStoreData';
import { ImageWithFallback } from '../common/ImageWithFallback';

export const InventoryView: React.FC = () => {
  const { products, updateStock, formatCurrency, setActiveTab, searchQuery, setSearchQuery } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStockFilter, setSelectedStockFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'name' | 'stock-asc' | 'stock-desc'>('stock-asc');
  const [editingStockItem, setEditingStockItem] = useState<ProductItem | null>(null);
  const [newStockVal, setNewStockVal] = useState<number>(0);

  const categories = ['All', 'Dresses', 'Sarees', 'Kurtis', 'Tops', 'Jeans', 'Footwear', 'Bags'];

  // Low stock and out of stock calculations
  const lowStockCount = products.filter(p => p.status === 'LOW STOCK').length;
  const outOfStockCount = products.filter(p => p.status === 'OUT OF STOCK').length;
  const healthyStockCount = products.filter(p => p.status === 'IN STOCK').length;

  const filteredInventory = useMemo(() => {
    return products
      .filter((p) => {
        const matchSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;

        let matchStock = true;
        if (selectedStockFilter === 'low') matchStock = p.status === 'LOW STOCK';
        if (selectedStockFilter === 'out') matchStock = p.status === 'OUT OF STOCK';
        if (selectedStockFilter === 'healthy') matchStock = p.status === 'IN STOCK';

        return matchSearch && matchCategory && matchStock;
      })
      .sort((a, b) => {
        if (sortBy === 'stock-asc') return a.stock - b.stock;
        if (sortBy === 'stock-desc') return b.stock - a.stock;
        return a.name.localeCompare(b.name);
      });
  }, [products, searchQuery, selectedCategory, selectedStockFilter, sortBy]);

  const handleOpenStockModal = (prod: ProductItem) => {
    setEditingStockItem(prod);
    setNewStockVal(prod.stock);
  };

  const handleSaveStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStockItem) return;
    updateStock(editingStockItem.id, Math.max(0, newStockVal));
    setEditingStockItem(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 1. Header & Summary Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Real-Time Inventory Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Monitor SKU buffer thresholds, update stock on hand, and mitigate stockout risk.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('advisor')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-rose-500/20 border border-amber-500/40 text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Smart Advisor Restock Engine</span>
        </button>
      </div>

      {/* 2. Low-Stock Warning Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div 
          onClick={() => setSelectedStockFilter('low')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            selectedStockFilter === 'low'
              ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/20'
              : 'bg-white border-slate-200/80 hover:border-amber-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Low Stock Warnings
            </span>
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-playfair text-slate-900">
            {lowStockCount} SKUs
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Below buffer safety threshold</div>
        </div>

        <div 
          onClick={() => setSelectedStockFilter('out')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            selectedStockFilter === 'out'
              ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-400/20'
              : 'bg-white border-slate-200/80 hover:border-rose-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Out of Stock (Zero Units)
            </span>
            <XCircle className="w-5 h-5 text-rose-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-playfair text-slate-900">
            {outOfStockCount} SKUs
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Immediate supplier PO required</div>
        </div>

        <div 
          onClick={() => setSelectedStockFilter('healthy')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            selectedStockFilter === 'healthy'
              ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400/20'
              : 'bg-white border-slate-200/80 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Healthy Stock Levels
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-playfair text-slate-900">
            {healthyStockCount} SKUs
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Optimal inventory turn velocity</div>
        </div>
      </div>

      {/* 3. Filter Controls */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4">
        
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search, Stock Filter & Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2 border-t border-slate-100">
          
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search SKU or product title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:bg-white focus:border-rose-500"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedStockFilter}
              onChange={(e) => setSelectedStockFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none cursor-pointer"
            >
              <option value="All">All Stock Levels</option>
              <option value="low">Low Stock (&lt;= Reorder)</option>
              <option value="out">Out of Stock (0 units)</option>
              <option value="healthy">Healthy Stock</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none cursor-pointer"
            >
              <option value="stock-asc">Sort: Stock (Lowest First)</option>
              <option value="stock-desc">Sort: Stock (Highest First)</option>
              <option value="name">Sort: Product Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. Complete Inventory Table with 1-Click Update Stock */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Product & Image</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Stock on Hand</th>
                <th className="py-3.5 px-4">Reorder Point</th>
                <th className="py-3.5 px-4">Unit Price</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  
                  {/* Product & Image */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                        <ImageWithFallback src={item.image} alt={item.name} />
                      </div>
                      <div>
                        <h4 className="font-playfair text-xs font-bold text-slate-900 line-clamp-1">
                          {item.name}
                        </h4>
                        <span className="text-[11px] text-slate-400">{item.fabric}</span>
                      </div>
                    </div>
                  </td>

                  {/* SKU */}
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">
                    {item.sku}
                  </td>

                  {/* Category */}
                  <td className="py-3 px-4 font-medium text-slate-600">
                    {item.category}
                  </td>

                  {/* Stock on Hand (Prevent Negative) */}
                  <td className="py-3 px-4 font-mono text-sm font-bold">
                    <span className={item.stock === 0 ? 'text-rose-600' : item.stock <= item.reorderLevel ? 'text-amber-600' : 'text-slate-900'}>
                      {item.stock} units
                    </span>
                  </td>

                  {/* Reorder Level */}
                  <td className="py-3 px-4 font-mono text-slate-500">
                    {item.reorderLevel} units
                  </td>

                  {/* Unit Price */}
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">
                    {formatCurrency(item.price)}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 ${
                        item.status === 'IN STOCK'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : item.status === 'LOW STOCK'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {item.status === 'IN STOCK' && <CheckCircle2 className="w-3 h-3" />}
                      {item.status === 'LOW STOCK' && <AlertTriangle className="w-3 h-3" />}
                      {item.status === 'OUT OF STOCK' && <XCircle className="w-3 h-3" />}
                      <span>{item.status}</span>
                    </span>
                  </td>

                  {/* Action: UPDATE STOCK */}
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleOpenStockModal(item)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-rose-600 text-white text-[11px] font-bold uppercase tracking-wider transition-colors shadow-2xs cursor-pointer"
                    >
                      Update Stock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Update Working Modal */}
      {editingStockItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-playfair text-lg font-bold text-slate-900">
                  Update Stock Buffer
                </h3>
                <span className="text-xs text-slate-500 font-mono">
                  {editingStockItem.name} ({editingStockItem.sku})
                </span>
              </div>
              <button
                onClick={() => setEditingStockItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStock} className="space-y-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Current Stock Level:</span>
                <span className="font-mono text-base font-bold text-slate-900">
                  {editingStockItem.stock} units
                </span>
              </div>

              {/* Adjust Stock Counter Controls (Prevents Negative Stock) */}
              <div>
                <label className="block font-bold text-slate-700 mb-2">
                  New Stock Count (Units):
                </label>
                <div className="flex items-center border border-slate-300 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setNewStockVal(Math.max(0, newStockVal - 1))}
                    className="p-3 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min="0"
                    value={newStockVal}
                    onChange={(e) => setNewStockVal(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full text-center font-mono text-lg font-bold text-slate-900 outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setNewStockVal(newStockVal + 1)}
                    className="p-3 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  * Negative inventory quantities are automatically blocked.
                </div>
              </div>

              {/* Quick Restock Increment Buttons */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setNewStockVal(editingStockItem.stock + 10)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono font-bold text-xs"
                >
                  +10 Units
                </button>
                <button
                  type="button"
                  onClick={() => setNewStockVal(editingStockItem.stock + 25)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono font-bold text-xs"
                >
                  +25 Units
                </button>
                <button
                  type="button"
                  onClick={() => setNewStockVal(editingStockItem.reorderLevel * 2)}
                  className="flex-1 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-mono font-bold text-xs"
                >
                  2x Reorder
                </button>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingStockItem(null)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-900 hover:bg-rose-600 text-white rounded-xl font-bold uppercase tracking-wider shadow-sm"
                >
                  Apply Stock Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
