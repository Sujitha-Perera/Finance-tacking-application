import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import CustomInput from "../ui/CustomInput";
import CustomButton from "../ui/CustomButton";
import toast from "react-hot-toast";

const transactionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.coerce.number().positive("Amount must be positive"),
  category: z.string().min(1, "Category is required"),
  type: z.enum(["income", "expense"]),
  date: z.string().min(1, "Date is required"),
  note: z.string().optional(),
});

export default function TransactionForm({
  onSubmit,
  loading = false,
  defaultValues = null,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: defaultValues || {
      type: "expense",
      date: new Date().toISOString().split("T")[0],
    },
  });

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
          <CustomInput placeholder="e.g., Food" {...register("category")} />
          {errors.category && (
            <span className="text-xs text-red-400">
              {errors.category.message}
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
