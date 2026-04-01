import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import DashboardLayout from '../components/layout/DashboardLayout';
import SummaryCards from '../components/dashboard/SummaryCards';
import TransactionTable from '../components/dashboard/TransactionTable';
import TransactionModal from '../components/dashboard/TransactionModal';
import SpendingChart from '../components/dashboard/SpendingChart';

const DashboardPage = ({ showToast }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [categories, setCategories] = useState([]);
  const [spendingData, setSpendingData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ type: '', category: '' });

  const fetchSummary = useCallback(async () => {
    try {
      const res = await api.get('/dashboard/summary');
      setSummary(res.data);
    } catch (err) {
      console.error('Failed to fetch summary', err);
    }
  }, []);

  const fetchTransactions = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      params.set('page', page);
      params.set('size', '10');
      params.set('sortBy', 'date');
      params.set('sortDir', 'desc');
      if (search) params.set('search', search);
      if (filters.type) params.set('type', filters.type);
      if (filters.category) params.set('category', filters.category);

      const res = await api.get(`/transactions?${params.toString()}`);
      setTransactions(res.data.content);
      setPagination({
        number: res.data.number,
        size: res.data.size,
        totalElements: res.data.totalElements,
        totalPages: res.data.totalPages,
      });
    } catch (err) {
      console.error('Failed to fetch transactions', err);
    }
  }, [page, search, filters]);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error('Failed to fetch categories', err);
    }
  }, []);

  const fetchSpending = useCallback(async () => {
    try {
      const res = await api.get('/dashboard/spending-by-category');
      setSpendingData(res.data);
    } catch (err) {
      console.error('Failed to fetch spending data', err);
    }
  }, []);

  const refreshAll = useCallback(() => {
    fetchSummary();
    fetchTransactions();
    fetchSpending();
  }, [fetchSummary, fetchTransactions, fetchSpending]);

  useEffect(() => {
    fetchCategories();
    refreshAll();
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [page, search, filters]);

  const handleAddTransaction = async (data) => {
    try {
      await api.post('/transactions', data);
      showToast('Transaction added successfully!', 'success');
      refreshAll();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to add transaction', 'error');
      throw err;
    }
  };

  const handleUpdateTransaction = async (data) => {
    try {
      await api.put(`/transactions/${editData.id}`, data);
      showToast('Transaction updated!', 'success');
      setEditData(null);
      refreshAll();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to update', 'error');
      throw err;
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      showToast('Transaction deleted', 'success');
      refreshAll();
    } catch (err) {
      showToast('Failed to delete', 'error');
    }
  };

  const handleSearch = useCallback((val) => {
    setSearch(val);
    setPage(0);
  }, []);

  const handleFilter = useCallback((f) => {
    setFilters(f);
    setPage(0);
  }, []);

  const openAddModal = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const openEditModal = (tx) => {
    setEditData(tx);
    setModalOpen(true);
  };

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && (
        <div className="space-y-6 animate-fade-in">
          <SummaryCards summary={summary} />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <TransactionTable
                transactions={transactions}
                pagination={pagination}
                categories={categories}
                onPageChange={setPage}
                onSearch={handleSearch}
                onFilter={handleFilter}
                onEdit={openEditModal}
                onDelete={handleDeleteTransaction}
                onAdd={openAddModal}
              />
            </div>
            <div>
              <SpendingChart data={spendingData} />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="animate-fade-in">
          <TransactionTable
            transactions={transactions}
            pagination={pagination}
            categories={categories}
            onPageChange={setPage}
            onSearch={handleSearch}
            onFilter={handleFilter}
            onEdit={openEditModal}
            onDelete={handleDeleteTransaction}
            onAdd={openAddModal}
          />
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="max-w-2xl mx-auto animate-fade-in">
          <SpendingChart data={spendingData} />
        </div>
      )}

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditData(null); }}
        onSubmit={editData ? handleUpdateTransaction : handleAddTransaction}
        categories={categories}
        editData={editData}
      />
    </DashboardLayout>
  );
};

export default DashboardPage;
