'use client';

import { useState } from 'react';
import { Receipt, ShoppingBag, ShoppingCart } from 'lucide-react';

const initialBazar = [
  { id: 'BZ-01', item: 'Miniket Rice (মিনিকেট চাল)', qty: '100 Kg', rate: '৳ 68/kg', total: 6800, vendor: 'Bismillah Store', meal: 'Lunch & Dinner' },
  { id: 'BZ-02', item: 'Broiler Chicken (ফার্মের মুরগি)', qty: '40 Kg', rate: '৳ 185/kg', total: 7400, vendor: 'Karwan Bazar Poultry', meal: 'Lunch' },
  { id: 'BZ-03', item: 'Rui Fish (রুই মাছ)', qty: '30 Kg', rate: '৳ 280/kg', total: 8400, vendor: 'Mayer Doa Matsya Arat', meal: 'Dinner' },
  { id: 'BZ-04', item: 'Vegetables & Potato (আলু ও সবজি)', qty: '60 Kg', rate: '৳ 45/kg', total: 2700, vendor: 'Sobji Bitan', meal: 'All Meals' },
  { id: 'BZ-05', item: 'Soybean Oil (তীর সয়াবিন তেল)', qty: '16 Ltr', rate: '৳ 165/L', total: 2640, vendor: 'Bismillah Store', meal: 'Cooking' },
];

export default function ResidentialKhanaPage() {
  const [bazarList, setBazarList] = useState(initialBazar);
  const [boarderCount] = useState(620);
  const [itemName, setItemName] = useState('');
  const [qty, setQty] = useState('');
  const [totalCost, setTotalCost] = useState('');
  const [mealType, setMealType] = useState('Lunch');
  const [toast, setToast] = useState('');

  const totalBazarCost = bazarList.reduce((sum, b) => sum + b.total, 0);
  const perHeadDailyCost = (totalBazarCost / boarderCount).toFixed(2);

  const handleAddBazar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !totalCost) return;
    const newItem = {
      id: `BZ-${Math.floor(10 + Math.random() * 90)}`,
      item: itemName,
      qty: qty || '1 Unit',
      rate: 'Market Rate',
      total: Number(totalCost),
      vendor: 'Local Market',
      meal: mealType,
    };
    setBazarList([newItem, ...bazarList]);
    setItemName('');
    setQty('');
    setTotalCost('');
    setToast(`Bazar entry of ৳ ${Number(totalCost).toLocaleString()} recorded! Daily mess per-head updated.`);
    setTimeout(() => setToast(''), 4000);
  };

  return (
    <div className="space-y-8 p-6 lg:p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">Session: 2026-2027</span>
            <span className="text-label-sm font-display text-outline">Residential Hostel & Mess Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Residential Khana & Daily Bazar Management</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            দৈনিক মেস বাজার খরচ, মাথাপিছু মিল হিসেব ও বোর্ডিং খানা ব্যবস্থাপনা
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn-secondary">
            <Receipt className="w-4 h-4 shrink-0" />
            Audit Mess Sheet
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-4 bg-emerald-100 text-emerald-800 rounded-xl flex items-center gap-3 animate-fade-in shadow-sm">
          <ShoppingBag className="w-6 h-6 shrink-0" />
          <span className="text-label-md font-display font-medium">{toast}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="kpi-card">
          <span className="text-label-sm text-outline uppercase">Active Boarders</span>
          <div className="text-headline-lg font-display text-primary mt-2">{boarderCount} Students</div>
          <p className="text-body-sm text-outline font-bn">নিয়মিত আবাসিক শিক্ষার্থী</p>
        </div>

        <div className="kpi-card">
          <span className="text-label-sm text-outline uppercase">Today's Bazar Cost</span>
          <div className="text-headline-lg font-display text-amber-700 mt-2">৳ {totalBazarCost.toLocaleString()}</div>
          <p className="text-body-sm text-outline font-bn">আজকের মোট বাজার খরচ</p>
        </div>

        <div className="kpi-card">
          <span className="text-label-sm text-outline uppercase">Per Head Meal Cost</span>
          <div className="text-headline-lg font-display text-emerald-700 mt-2">৳ {perHeadDailyCost} / day</div>
          <p className="text-body-sm text-outline font-bn">দৈনিক মাথাপিছু খাবার খরচ</p>
        </div>

        <div className="kpi-card">
          <span className="text-label-sm text-outline uppercase">Meals Served</span>
          <div className="text-headline-lg font-display text-on-surface mt-2">1,860 Meals</div>
          <p className="text-body-sm text-outline font-bn">সকাল, দুপুর ও রাত মিলিয়ে</p>
        </div>
      </div>

      {/* Two Columns: New Bazar Form + Daily Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Bazar Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="card space-y-6">
            <h2 className="text-headline-sm font-display text-on-surface">Daily Mess Bazar Entry</h2>
            <p className="text-body-sm text-on-surface-variant font-bn">আজকের কেনাকাটার বিবরণ যোগ করুন</p>

            <form onSubmit={handleAddBazar} className="space-y-4">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Item Name (পণ্যের নাম) *</label>
                <input
                  type="text"
                  required
                  value={itemName}
                  onChange={e => setItemName(e.target.value)}
                  className="input-field"
                  placeholder="e.g. ডিম (১ খাঁচা) বা রুই মাছ"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Quantity / Unit</label>
                <input
                  type="text"
                  value={qty}
                  onChange={e => setQty(e.target.value)}
                  className="input-field"
                  placeholder="e.g. 50 Kg / 200 Pcs"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Meal Target</label>
                <select
                  value={mealType}
                  onChange={e => setMealType(e.target.value)}
                  className="input-field"
                >
                  <option>Breakfast (সকালের নাস্তা)</option>
                  <option>Lunch (দুপুরের খাবার)</option>
                  <option>Dinner (রাতের খাবার)</option>
                  <option>All Meals (সার্বক্ষণিক)</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Total Bill (মোট টাকা) *</label>
                <input
                  type="number"
                  required
                  value={totalCost}
                  onChange={e => setTotalCost(e.target.value)}
                  className="input-field font-mono font-bold text-primary text-headline-sm"
                  placeholder="৳ 0.00"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3.5 text-label-md font-bold justify-center">
                <ShoppingCart className="w-5 h-5 shrink-0" />
                Add to Daily Mess Voucher
              </button>
            </form>
          </div>
        </div>

        {/* Right: Bazar Ledger Table (7 cols) */}
        <div className="lg:col-span-7">
          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-headline-sm font-display text-on-surface">Today's Bazar Itemized Ledger</h2>
              <span className="badge-primary">16 Nov 2026</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-body-md">
                <thead>
                  <tr className="border-b border-surface-container text-label-md text-on-surface-variant">
                    <th className="py-3 px-3">Item Description</th>
                    <th className="py-3 px-3">Qty / Rate</th>
                    <th className="py-3 px-3">Meal</th>
                    <th className="py-3 px-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {bazarList.map((b) => (
                    <tr key={b.id} className="table-row">
                      <td className="py-3.5 px-3">
                        <div className="font-semibold text-on-surface">{b.item}</div>
                        <div className="text-body-sm text-outline">{b.vendor}</div>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[13px] text-on-surface-variant">
                        <div>{b.qty}</div>
                        <div className="text-outline">{b.rate}</div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="badge-neutral text-[11px]">{b.meal}</span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-primary">
                        ৳ {b.total.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
