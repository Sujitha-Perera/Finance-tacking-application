import React from "react";
import { Edit2, Trash2 } from "lucide-react";

export default function CategoryTable({ categories = [], loading = false, onEdit, onDelete }) {
  if (loading) return <div className="text-center py-8 text-purple-300">Loading...</div>;
  if (!categories.length) return <div className="text-center py-8 text-purple-300">No categories found</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {categories.map((cat) => (
        <div key={cat.id} className="glass p-4 hover:bg-white/10 transition-colors">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-purple-100 font-semibold">{cat.name}</h3>
            <div className="flex gap-2">
              <button onClick={() => onEdit(cat)} className="p-1.5 text-violet-400 hover:bg-violet-500/20 rounded">
                <Edit2 className="w-4 h-4" />
              </button>
              <button onClick={() => onDelete(cat.id)} className="p-1.5 text-red-400 hover:bg-red-500/20 rounded">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${cat.type === 'income' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-red-500/20 text-red-200'}`}>
              {cat.type}
            </span>
            <p className="text-sm text-purple-300 ml-2">{cat.description || ''}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
