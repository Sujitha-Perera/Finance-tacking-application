import React from "react";

export default function FilterDropdown({ options, value, onChange }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="px-3 py-2 rounded-xl bg-white/5 text-purple-100 ring-1 ring-white/10"
    >
      <option value="" className="bg-gray-900 text-shadow-fuchsia-200" >All</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
