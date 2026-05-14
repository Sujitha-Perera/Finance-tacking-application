import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import CustomInput from "../ui/CustomInput";
import CustomButton from "../ui/CustomButton";
import toast from "react-hot-toast";

const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.enum(["income", "expense"]),
});

export default function CategoryForm({
  onSubmit,
  loading = false,
  defaultValues = null,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: defaultValues || { type: "expense" },
  });

  const onSubmitHandler = async (data) => {
    try {
      await onSubmit(data);
      toast.success(defaultValues ? "Category updated" : "Category created");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save category");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Category Name
        </label>
        <CustomInput
          placeholder="e.g., Groceries, Salary"
          {...register("name")}
        />
        {errors.name && (
          <span className="text-xs text-red-400">{errors.name.message}</span>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-purple-200 mb-2">
          Type
        </label>
        <select
          {...register("type")}
          className="w-full px-3 py-2 rounded-xl bg-white/5 text-purple-100 ring-1 ring-white/10 focus:ring-2 focus:ring-violet-600 outline-none"
        >
          <option value="income" className="bg-gray-900 text-shadow-fuchsia-100">
            Income
          </option>

          <option value="expense" className="bg-gray-900 text-shadow-fuchsia-200">
            Expense
          </option>
        </select>
        {errors.type && (
          <span className="text-xs text-red-400">{errors.type.message}</span>
        )}
      </div>

      <CustomButton
        type="submit"
        loading={isSubmitting || loading}
        className="w-full justify-center py-3"
      >
        {defaultValues ? "Update Category" : "Create Category"}
      </CustomButton>
    </form>
  );
}
