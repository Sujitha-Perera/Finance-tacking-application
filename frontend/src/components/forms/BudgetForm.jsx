import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import CustomInput from "../ui/CustomInput";
import CustomButton from "../ui/CustomButton";
import toast from "react-hot-toast";
import { categoryService } from "../../services/apiService";

const budgetSchema = z.object({
  CategoryId: z.coerce.number().min(1, "Category is required"),
  limit: z.coerce.number().positive("Limit must be positive"),
  month: z.string().min(1, "Month is required"),
});

export default function BudgetForm({
  onSubmit,
  loading = false,
  defaultValues = null,
}) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await categoryService.list();
      setCategories(response.data.categories || []);
    } catch (error) {
      toast.error("Failed to load categories");
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      CategoryId: defaultValues?.CategoryId || "",
      limit: defaultValues?.limit || "",
      month:
        defaultValues?.month ||
        new Date().toISOString().split("T")[0].substring(0, 7),
    },
  });

  useEffect(() => {
    reset({
      CategoryId: defaultValues?.CategoryId || "",
      limit: defaultValues?.limit || "",
      month:
        defaultValues?.month ||
        new Date().toISOString().split("T")[0].substring(0, 7),
    });
  }, [defaultValues, reset]);

  const onSubmitHandler = async (data) => {
    try {
      await onSubmit(data);
      toast.success(defaultValues ? "Budget updated" : "Budget created");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save budget");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Category
        </label>
        <select
          {...register("CategoryId")}
          className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-purple-100 focus:outline-none focus:border-violet-500"
        >
          <option value="" className="bg-gray-900 text-purple-100">
            Select a category
          </option>
          {categories.map((cat) => (
            <option
              key={cat.id}
              value={cat.id}
              className="bg-gray-900 text-purple-100"
            >
              {cat.name}
            </option>
          ))}
        </select>
        {errors.CategoryId && (
          <span className="text-xs text-red-400">
            {errors.CategoryId.message}
          </span>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Budget Limit
        </label>
        <CustomInput
          type="number"
          step="0.01"
          placeholder="0.00"
          {...register("limit")}
        />
        {errors.limit && (
          <span className="text-xs text-red-400">{errors.limit.message}</span>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Month
        </label>
        <CustomInput type="month" {...register("month")} />
        {errors.month && (
          <span className="text-xs text-red-400">{errors.month.message}</span>
        )}
      </div>

      <CustomButton
        type="submit"
        loading={isSubmitting || loading}
        className="w-full justify-center py-3"
      >
        {defaultValues ? "Update Budget" : "Create Budget"}
      </CustomButton>
    </form>
  );
}
