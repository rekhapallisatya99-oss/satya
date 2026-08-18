import React, { useState } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductItem } from '../../data/mockStoreData';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose }) => {
  const { addProduct } = useStore();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductItem['category']>('Dresses');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountPercent, setDiscountPercent] = useState('20');
  const [stock, setStock] = useState('25');
  const [reorderLevel, setReorderLevel] = useState('10');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop');
  const [description, setDescription] = useState('');
  const [fabric, setFabric] = useState('Pure Chiffon / Silk Blend');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;

    addProduct({
      name,
      category,
      price: Number(price),
      originalPrice: Number(originalPrice || Number(price) * 1.3),
      discountPercent: Number(discountPercent || 0),
      rating: 4.8,
      reviewsCount: 12,
      stock: Number(stock),
      reorderLevel: Number(reorderLevel),
      status: 'IN STOCK',
      image,
      description: description || 'Elegant fashion garment crafted from artisanal textile.',
      fabric: fabric || 'Premium Cotton Silk',
      isFeatured: true,
      costPrice: Math.round(Number(price) * 0.5)
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-xl bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-rose-600">
              New Inventory Catalog Entry
            </div>
            <h3 className="font-playfair text-xl font-bold text-slate-900">
              Add Fashion Product
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div>
            <label className="block font-bold text-slate-700 mb-1">Product Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Vintage Velvet Evening Gown"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none cursor-pointer"
              >
                <option value="Dresses">Dresses</option>
                <option value="Sarees">Sarees</option>
                <option value="Kurtis">Kurtis</option>
                <option value="Tops">Tops</option>
                <option value="Jeans">Jeans</option>
                <option value="Footwear">Footwear</option>
                <option value="Bags">Bags</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Fabric / Material</label>
              <input
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Price (₹) *</label>
              <input
                type="number"
                required
                min="0"
                placeholder="2999"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">MRP Price (₹)</label>
              <input
                type="number"
                min="0"
                placeholder="3999"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Discount (%)</label>
              <input
                type="number"
                min="0"
                max="90"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Initial Stock (Units) *</label>
              <input
                type="number"
                required
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Reorder Level Threshold *</label>
              <input
                type="number"
                required
                min="1"
                value={reorderLevel}
                onChange={(e) => setReorderLevel(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Image URL (Unsplash or CDN)</label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px] outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Product Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Silhouette details, cut, lining, styling tips..."
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-slate-900 hover:bg-rose-600 text-white rounded-xl font-bold uppercase tracking-wider shadow-sm cursor-pointer"
            >
              Publish to Catalog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
