import React from "react";

export default function CustomCard({ children, className = "" }) {
  return <div className={`glass p-4 ${className}`}>{children}</div>;
}
