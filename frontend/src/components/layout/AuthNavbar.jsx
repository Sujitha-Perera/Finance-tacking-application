import React from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

const navLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-white text-slate-950"
      : "text-slate-200 hover:bg-white/10 hover:text-white"
  }`;

export default function AuthNavbar() {
  return (
    <header className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/20">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">
            Finance Tracker
          </div>
          <div className="text-xs text-slate-300">
            Take control of every rupee
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 shadow-2xl shadow-black/10 backdrop-blur-md">
        <NavLink to="/login" className={navLinkClass}>
          Login
        </NavLink>
        <NavLink to="/register" className={navLinkClass}>
          Register
        </NavLink>
      </nav>

      <div className="hidden justify-end md:flex">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Secure budgeting and transaction tracking
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
