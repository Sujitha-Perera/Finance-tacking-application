import React from "react";

export default function Pagination({ page, total, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="px-3 py-1 rounded-md bg-white/5"
      >
        Prev
      </button>
      <div className="text-sm text-purple-200">
        {page} / {total}
      </div>
      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= total}
        className="px-3 py-1 rounded-md bg-white/5"
      >
        Next
      </button>
    </div>
  );
}
