import { useState } from 'react';
import { Search, Filter, Plus, Edit3, Trash2, ChevronLeft, ChevronRight, IndianRupee } from 'lucide-react';

const TransactionTable = ({ transactions, pagination, categories, onPageChange, onSearch, onFilter, onEdit, onDelete, onAdd }) => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const handleSearch = (val) => {
    setSearch(val);
    onSearch(val);
  };

  const handleTypeFilter = (val) => {
    setFilterType(val);
    onFilter({ type: val, category: filterCategory });
  };

  const handleCategoryFilter = (val) => {
    setFilterCategory(val);
    onFilter({ type: filterType, category: val });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="glass-card animate-fade-in">
      {/* Header */}
      <div className="p-5 border-b border-dark-700/50">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
          <button
            id="btn-add-transaction"
            onClick={onAdd}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Plus size={16} />
            Add Transaction
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
            <input
              id="search-transactions"
              type="text"
              placeholder="Search by note..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-dark-900/80 border border-dark-700 rounded-lg text-sm text-dark-200 placeholder:text-dark-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
            />
          </div>
          <select
            id="filter-type"
            value={filterType}
            onChange={(e) => handleTypeFilter(e.target.value)}
            className="px-3 py-2.5 bg-dark-900/80 border border-dark-700 rounded-lg text-sm text-dark-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all cursor-pointer"
          >
            <option value="">All Types</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
          <select
            id="filter-category"
            value={filterCategory}
            onChange={(e) => handleCategoryFilter(e.target.value)}
            className="px-3 py-2.5 bg-dark-900/80 border border-dark-700 rounded-lg text-sm text-dark-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700/50">
              <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-5 py-3">Date</th>
              <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-5 py-3">Category</th>
              <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-5 py-3">Note</th>
              <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-5 py-3">Type</th>
              <th className="text-right text-xs font-medium text-dark-500 uppercase tracking-wider px-5 py-3">Amount</th>
              <th className="text-right text-xs font-medium text-dark-500 uppercase tracking-wider px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-800/50">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-12 text-dark-500">
                  <div className="flex flex-col items-center gap-2">
                    <Receipt size={40} className="text-dark-700" />
                    <p>No transactions yet</p>
                    <p className="text-xs">Click "Add Transaction" to get started</p>
                  </div>
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-dark-800/30 transition-colors duration-150">
                  <td className="px-5 py-4 text-sm text-dark-300">{formatDate(tx.date)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tx.categoryColor }} />
                      <span className="text-sm text-dark-200">{tx.categoryName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-dark-400 max-w-[200px] truncate">{tx.note || '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium
                      ${tx.type === 'INCOME'
                        ? 'bg-emerald-600/15 text-emerald-400 border border-emerald-500/20'
                        : 'bg-rose-600/15 text-rose-400 border border-rose-500/20'
                      }`}>
                      {tx.type === 'INCOME' ? '↑ Income' : '↓ Expense'}
                    </span>
                  </td>
                  <td className={`px-5 py-4 text-right text-sm font-semibold ${tx.type === 'INCOME' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    <span className="flex items-center justify-end gap-0.5">
                      {tx.type === 'INCOME' ? '+' : '-'}₹{Number(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(tx)}
                        className="p-2 rounded-lg text-dark-500 hover:text-indigo-400 hover:bg-indigo-600/10 transition-all duration-200"
                        title="Edit"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => onDelete(tx.id)}
                        className="p-2 rounded-lg text-dark-500 hover:text-rose-400 hover:bg-rose-600/10 transition-all duration-200"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-4 border-t border-dark-700/50">
          <p className="text-xs text-dark-500">
            Showing {pagination.number * pagination.size + 1} to {Math.min((pagination.number + 1) * pagination.size, pagination.totalElements)} of {pagination.totalElements}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onPageChange(pagination.number - 1)}
              disabled={pagination.number === 0}
              className="p-2 rounded-lg text-dark-400 hover:text-dark-200 hover:bg-dark-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => onPageChange(i)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-all
                  ${i === pagination.number ? 'bg-indigo-600 text-white' : 'text-dark-400 hover:bg-dark-800'}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => onPageChange(pagination.number + 1)}
              disabled={pagination.number >= pagination.totalPages - 1}
              className="p-2 rounded-lg text-dark-400 hover:text-dark-200 hover:bg-dark-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Need the receipt icon for empty state
import { Receipt } from 'lucide-react';

export default TransactionTable;
