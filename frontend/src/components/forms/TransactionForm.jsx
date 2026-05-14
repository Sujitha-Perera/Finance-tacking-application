import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import CustomInput from "../ui/CustomInput";
import CustomButton from "../ui/CustomButton";
import toast from "react-hot-toast";
import { categoryService } from "../../services/apiService";

const transactionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.coerce.number().positive("Amount must be positive"),
  CategoryId: z.coerce.number().min(1, "Category is required"),
  type: z.enum(["income", "expense"]),
  date: z.string().min(1, "Date is required"),
  note: z.string().optional(),
});

export default function TransactionForm({
  onSubmit,
  loading = false,
  defaultValues = null,
}) {
  const [categories, setCategories] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      title: defaultValues?.title || "",
      amount: defaultValues?.amount || "",
      CategoryId: defaultValues?.CategoryId || "",
      type: defaultValues?.type || "expense",
      date: defaultValues?.date || new Date().toISOString().split("T")[0],
      note: defaultValues?.note || "",
    },
  });

  const selectedType = watch("type");

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    reset({
      title: defaultValues?.title || "",
      amount: defaultValues?.amount || "",
      CategoryId: defaultValues?.CategoryId || "",
      type: defaultValues?.type || "expense",
      date: defaultValues?.date || new Date().toISOString().split("T")[0],
      note: defaultValues?.note || "",
    });
  }, [defaultValues, reset]);

  const loadCategories = async () => {
    try {
      const response = await categoryService.list();
      setCategories(response.data.categories || []);
    } catch (error) {
      toast.error("Failed to load categories");
    }
  };

  const filteredCategories = categories.filter(
    (cat) => cat.type === selectedType,
  );

  useEffect(() => {
    if (!categories.length) {
      return;
    }

    const currentType = getValues("type");
    const hasTypeMatch = categories.some((cat) => cat.type === currentType);

    if (!hasTypeMatch) {
      setValue("type", categories[0].type, { shouldValidate: true });
      setValue("CategoryId", "", { shouldValidate: true });
    }
  }, [categories, getValues, setValue]);

  useEffect(() => {
    const currentCategoryId = Number(getValues("CategoryId"));

    if (!currentCategoryId) {
      return;
    }

    const isCategoryValidForType = categories.some(
      (cat) => cat.id === currentCategoryId && cat.type === selectedType,
    );

    if (!isCategoryValidForType) {
      setValue("CategoryId", "", { shouldValidate: true });
    }
  }, [selectedType, categories, getValues, setValue]);

  const onSubmitHandler = async (data) => {
    try {
      await onSubmit(data);
      toast.success(
        defaultValues ? "Transaction updated" : "Transaction created",
      );
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to save transaction",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Title
        </label>
        <CustomInput
          placeholder="e.g., Grocery Shopping"
          {...register("title")}
        />
        {errors.title && (
          <span className="text-xs text-red-400">{errors.title.message}</span>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Amount
        </label>
        <CustomInput
          type="number"
          step="0.01"
          placeholder="0.00"
          {...register("amount")}
        />
        {errors.amount && (
          <span className="text-xs text-red-400">{errors.amount.message}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Type
          </label>
          <select
            {...register("type")}
            className="w-full px-3 py-2 rounded-xl bg-white/5 text-purple-100 ring-1 ring-white/10 focus:ring-2 focus:ring-violet-600 outline-none"
          >
            <option
              value="income"
              className="bg-gray-900 text-shadow-fuchsia-100"
            >
              Income
            </option>
            <option
              value="expense"
              className="bg-gray-900 text-shadow-fuchsia-200"
            >
              Expense
            </option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Category
          </label>
          <select
            {...register("CategoryId")}
            className="w-full px-3 py-2 rounded-xl bg-white/5 text-purple-100 ring-1 ring-white/10 focus:ring-2 focus:ring-violet-600 outline-none"
          >
            <option value="" className="bg-gray-900 text-purple-100">
              {filteredCategories.length
                ? "Select a category"
                : "No categories for this type"}
            </option>
            {filteredCategories.map((cat) => (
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
      </div>

      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Date
        </label>
        <CustomInput type="date" {...register("date")} />
        {errors.date && (
          <span className="text-xs text-red-400">{errors.date.message}</span>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Note (Optional)
        </label>
        <textarea
          {...register("note")}
          placeholder="Add a note..."
          className="w-full px-3 py-2 rounded-xl bg-white/5 text-purple-100 placeholder:text-purple-300 ring-1 ring-white/10 focus:ring-2 focus:ring-violet-600 outline-none"
          rows="3"
        />
      </div>

      <CustomButton
        type="submit"
        loading={isSubmitting || loading}
        className="w-full justify-center py-3"
      >
        {defaultValues ? "Update Transaction" : "Add Transaction"}
      </CustomButton>
    </form>
  );
}
