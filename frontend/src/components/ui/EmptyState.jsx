import React from "react";

export default function EmptyState({ title, subtitle }) {
  return (
    <div className="glass p-8 text-center">
      <div className="text-xl text-purple-100 font-semibold">{title}</div>
      <div className="text-sm text-purple-300 mt-2">{subtitle}</div>
    </div>
  );
}
