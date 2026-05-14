import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center p-6">
      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 animate-pulse" />
    </div>
  );
}
