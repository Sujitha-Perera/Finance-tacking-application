import React from "react";
import { Trash2, Edit2 } from "lucide-react";
import { currency, formatDate } from "../../utils/format";
import Pagination from "../ui/Pagination";

export default function TransactionTable({
  transactions = [],
  loading = false,
  onEdit,
  onDelete,
  page = 1,
  totalPages = 1,
  onPageChange,
}) {
  if (loading) {
    return <div className="text-center py-8 text-purple-300">Loading...</div>;
  }

  if (!transactions.length) {
    return (
      <div className="text-center py-8 text-purple-300">
        No transactions found
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-left text-purple-200">Title</th>
              <th className="px-4 py-3 text-left text-purple-200">Amount</th>
              <th className="px-4 py-3 text-left text-purple-200">Category</th>
              <th className="px-4 py-3 text-left text-purple-200">Type</th>
              <th className="px-4 py-3 text-left text-purple-200">Date</th>
              <th className="px-4 py-3 text-right text-purple-200">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((trans) => (
              <tr
                key={trans.id}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-4 py-3 text-purple-100">{trans.title}</td>
                <td
                  className={`px-4 py-3 font-semibold ${
                    trans.type === "income"
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  {trans.type === "income" ? "+" : "-"}
                  {currency(trans.amount)}
                </td>
                <td className="px-4 py-3 text-purple-200">
                  {trans.Category?.name || "Uncategorized"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      trans.type === "income"
                        ? "bg-emerald-500/20 text-emerald-200"
                        : "bg-red-500/20 text-red-200"
                    }`}
                  >
                    {trans.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-purple-300">
                  {formatDate(trans.date)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onEdit(trans)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-violet-400 hover:bg-violet-500/20 rounded transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(trans.id)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-red-400 hover:bg-red-500/20 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex justify-end">
          <Pagination page={page} total={totalPages} onChange={onPageChange} />
        </div>
      )}
    </div>
  );
}
