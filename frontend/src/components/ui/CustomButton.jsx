import React from "react";

export default function CustomButton({ children, loading, disabled, ...props }) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${props.className || ""}`}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
}
