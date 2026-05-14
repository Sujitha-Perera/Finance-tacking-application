import React, { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchBar from "../../components/ui/SearchBar";
import CustomButton from "../../components/ui/CustomButton";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import CategoryForm from "../../components/forms/CategoryForm";
import CategoryTable from "../../components/tables/CategoryTable";
import EmptyState from "../../components/ui/EmptyState";
import { categoryService } from "../../services/apiService";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadCategories();
  }, [query]);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const response = await categoryService.list({ search: query });
      setCategories(response.data.categories || []);
    } catch (error) {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingId(null);
    setSelectedCategory(null);
    setModalOpen(true);
  };

  const handleEditClick = (category) => {
    setEditingId(category.id);
    setSelectedCategory(category);
    setModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setSelectedCategory({ id });
    setDeleteConfirmOpen(true);
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editingId) {
        await categoryService.update(editingId, data);
      } else {
        await categoryService.create(data);
      }
      setModalOpen(false);
      await loadCategories();
    } catch (error) {
      throw error;
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await categoryService.delete(selectedCategory.id);
      toast.success("Category deleted");
      setDeleteConfirmOpen(false);
      await loadCategories();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to delete category",
      );
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-purple-100">
              Categories
            </h1>
            <p className="text-sm text-purple-300 mt-1">
              Organize your income and expenses
            </p>
          </div>
          <CustomButton
            onClick={handleAddClick}
            className="flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Category
          </CustomButton>
        </div>

        <div className="glass p-6">
          <SearchBar
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories by name or type..."
          />
        </div>

        {loading ? (
          <div className="text-center py-12 text-purple-300">
            Loading categories...
          </div>
        ) : categories.length > 0 ? (
          <CategoryTable
            categories={categories}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        ) : (
          <EmptyState
            title="No categories yet"
            subtitle="Create categories to organize your transactions"
          />
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Category" : "Create Category"}
      >
        <CategoryForm
          onSubmit={handleFormSubmit}
          defaultValues={selectedCategory}
        />
      </Modal>

      <ConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Category"
        message="Are you sure you want to delete this category? This action cannot be undone."
      />
    </DashboardLayout>
  );
}
