import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass p-8 text-center">
        <h1 className="text-3xl text-purple-100">404</h1>
        <p className="text-purple-300 mt-2">Page not found</p>
        <Link
          to="/"
          className="mt-4 inline-block px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
