import { useState, useEffect } from 'react';
import { X, IndianRupee } from 'lucide-react';

const TransactionModal = ({ isOpen, onClose, onSubmit, categories, editData }) => {
  const [form, setForm] = useState({
    categoryId: '',
    type: 'EXPENSE',
    amount: '',
    note: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setForm({
        categoryId: editData.categoryId?.toString() || '',
        type: editData.type || 'EXPENSE',
        amount: editData.amount?.toString() || '',
        note: editData.note || '',
        date: editData.date || new Date().toISOString().split('T')[0],
      });
    } else {
      setForm({
        categoryId: '',
        type: 'EXPENSE',
        amount: '',
        note: '',
        date: new Date().toISOString().split('T')[0],
      });
    }
  }, [editData, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        categoryId: parseInt(form.categoryId),
        amount: parseFloat(form.amount),
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg glass-card p-0 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
          <h3 className="text-lg font-semibold text-white">
            {editData ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-dark-400 hover:text-dark-200 hover:bg-dark-700 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Type Toggle */}
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Type</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setForm({ ...form, type: 'EXPENSE' })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border
                  ${form.type === 'EXPENSE'
                    ? 'bg-rose-600/20 text-rose-400 border-rose-500/30'
                    : 'bg-dark-800 text-dark-400 border-dark-700 hover:bg-dark-700'
                  }`}
              >
                ↓ Expense
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, type: 'INCOME' })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border
                  ${form.type === 'INCOME'
                    ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-dark-800 text-dark-400 border-dark-700 hover:bg-dark-700'
                  }`}
              >
                ↑ Income
              </button>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Amount (₹)</label>
            <div className="relative">
              <IndianRupee size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-500" />
              <input
                id="tx-amount"
                type="number"
                step="0.01"
                min="0.01"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="input-field pl-10"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Category</label>
            <select
              id="tx-category"
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="select-field"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Date</label>
            <input
              id="tx-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="input-field"
              required
            />
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Note (optional)</label>
            <input
              id="tx-note"
              type="text"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="input-field"
              placeholder="e.g., Weekly groceries"
              maxLength={255}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button
              id="tx-submit"
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                editData ? 'Update' : 'Add Transaction'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
