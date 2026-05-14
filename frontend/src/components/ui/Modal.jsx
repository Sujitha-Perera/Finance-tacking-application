import React from "react";

export default function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="glass z-10 w-full max-w-2xl p-6">
        {title && <h3 className="text-lg text-purple-100 mb-4">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
