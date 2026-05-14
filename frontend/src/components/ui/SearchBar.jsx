import React from "react";

export default function SearchBar({ value, onChange, placeholder = "Search" }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2 rounded-xl bg-white/5 text-purple-100 placeholder:text-purple-300 ring-1 ring-white/10"
    />
  );
}
