import React from "react";
import { Edit2, Trash2 } from "lucide-react";
import { currency } from "../../utils/format";

export default function BudgetTable({
  budgets = [],
  loading = false,
  onEdit,
  onDelete,
}) {
  if (loading)
    return <div className="text-center py-8 text-purple-300">Loading...</div>;
  if (!budgets.length)
    return (
      <div className="text-center py-8 text-purple-300">No budgets found</div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {budgets.map((budget) => {
        const spent = budget.spent ?? 0;
        const limit = budget.limit ?? 0;
        const pct = limit ? Math.round((spent / limit) * 100) : 0;
        const exceeded = pct > 100;

        return (
          <div
            key={budget.id}
            className="glass p-4 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-purple-100 font-semibold">
                  {budget.Category?.name || "Uncategorized"}
                </h3>
                <p className="text-xs text-purple-400 mt-1">
                  {budget.month || ""}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(budget)}
                  className="p-1.5 text-violet-400 hover:bg-violet-500/20 rounded"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(budget.id)}
                  className="p-1.5 text-red-400 hover:bg-red-500/20 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-purple-300">
                  {currency(spent)} / {currency(limit)}
                </span>
                <span
                  className={`font-semibold ${exceeded ? "text-red-400" : "text-emerald-400"}`}
                >
                  {Math.min(pct, 999)}%
                </span>
              </div>

              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`${exceeded ? "bg-red-500" : pct > 80 ? "bg-amber-400" : "bg-emerald-500"} h-full transition-all rounded-full`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>

              {exceeded && (
                <div className="text-xs text-red-400 font-semibold">
                  Exceeded by {currency(spent - limit)}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
