import React, { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchBar from "../../components/ui/SearchBar";
import FilterDropdown from "../../components/ui/FilterDropdown";
import CustomButton from "../../components/ui/CustomButton";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import TransactionForm from "../../components/forms/TransactionForm";
import TransactionTable from "../../components/tables/TransactionTable";
import EmptyState from "../../components/ui/EmptyState";
import { transactionService } from "../../services/apiService";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadTransactions();
  }, [page, query, filter]);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const response = await transactionService.list({
        page,
        search: query,
        type: filter,
      });
      setTransactions(response.data.transactions || []);
      setTotalPages(response.data.totalPages || 1);
    } catch (error) {
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingId(null);
    setSelectedTransaction(null);
    setModalOpen(true);
  };

  const handleEditClick = (transaction) => {
    setEditingId(transaction.id);
    setSelectedTransaction(transaction);
    setModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setSelectedTransaction({ id });
    setDeleteConfirmOpen(true);
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editingId) {
        await transactionService.update(editingId, data);
      } else {
        await transactionService.create(data);
      }
      setModalOpen(false);
      await loadTransactions();
    } catch (error) {
      throw error;
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await transactionService.delete(selectedTransaction.id);
      toast.success("Transaction deleted");
      setDeleteConfirmOpen(false);
      await loadTransactions();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to delete transaction",
      );
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-purple-100">
              Transactions
            </h1>
            <p className="text-sm text-purple-300 mt-1">
              Manage your income and expenses
            </p>
          </div>
          <CustomButton
            onClick={handleAddClick}
            className="flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Transaction
          </CustomButton>
        </div>

        <div className="glass p-6">
          <div className="flex gap-3 mb-6">
            <SearchBar
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search transactions..."
            />
            <FilterDropdown
              options={[
                { value: "income", label: "Income" },
                { value: "expense", label: "Expense" },
              ]}
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
            />
          </div>

          {transactions.length > 0 ? (
            <TransactionTable
              transactions={transactions}
              loading={loading}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          ) : (
            <EmptyState
              title="No transactions yet"
              subtitle="Create your first transaction to start tracking your spending"
            />
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Transaction" : "Add Transaction"}
      >
        <TransactionForm
          onSubmit={handleFormSubmit}
          defaultValues={selectedTransaction}
        />
      </Modal>

      <ConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Transaction"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
      />
    </DashboardLayout>
  );
}
