import React, { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchBar from "../../components/ui/SearchBar";
import CustomButton from "../../components/ui/CustomButton";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import BudgetForm from "../../components/forms/BudgetForm";
import BudgetTable from "../../components/tables/BudgetTable";
import EmptyState from "../../components/ui/EmptyState";
import { budgetService } from "../../services/apiService";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadBudgets();
  }, [query]);

  const loadBudgets = async () => {
    try {
      setLoading(true);
      const response = await budgetService.list({ search: query });
      setBudgets(response.data.budgets || []);
    } catch (error) {
      toast.error("Failed to load budgets");
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingId(null);
    setSelectedBudget(null);
    setModalOpen(true);
  };

  const handleEditClick = (budget) => {
    setEditingId(budget.id);
    setSelectedBudget(budget);
    setModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setSelectedBudget({ id });
    setDeleteConfirmOpen(true);
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editingId) {
        await budgetService.update(editingId, data);
      } else {
        await budgetService.create(data);
      }
      setModalOpen(false);
      await loadBudgets();
    } catch (error) {
      throw error;
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await budgetService.delete(selectedBudget.id);
      toast.success("Budget deleted");
      setDeleteConfirmOpen(false);
      await loadBudgets();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete budget");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-purple-100">Budgets</h1>
            <p className="text-sm text-purple-300 mt-1">
              Set and track your monthly budgets
            </p>
          </div>
          <CustomButton
            onClick={handleAddClick}
            className="flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Budget
          </CustomButton>
        </div>

        <div className="glass p-6">
          <SearchBar
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search budgets by month or category..."
          />
        </div>

        {loading ? (
          <div className="text-center py-12 text-purple-300">
            Loading budgets...
          </div>
        ) : budgets.length > 0 ? (
          <BudgetTable
            budgets={budgets}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        ) : (
          <EmptyState
            title="No budgets yet"
            subtitle="Create your first budget to track your spending limits"
          />
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Budget" : "Create Budget"}
      >
        <BudgetForm
          onSubmit={handleFormSubmit}
          defaultValues={selectedBudget}
        />
      </Modal>

      <ConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Budget"
        message="Are you sure you want to delete this budget? This action cannot be undone."
      />
    </DashboardLayout>
  );
}
