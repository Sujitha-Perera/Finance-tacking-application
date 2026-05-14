import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { Home, Wallet, Grid, PieChart, User, LogOut } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

const NavItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 p-3 rounded-xl ${isActive ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white" : "text-purple-200 hover:bg-white/5"}`
    }
  >
    <Icon className="w-5 h-5" />
    <span className="text-sm">{label}</span>
  </NavLink>
);

export default function Sidebar() {
  const { logout } = useContext(AuthContext);
  return (
    <aside className="w-72 p-6 hidden lg:block">
      <div className="glass p-4">
        <h2 className="text-xl font-semibold text-purple-100">
          Finance Tracker
        </h2>
        <nav className="mt-6 flex flex-col gap-2">
          <NavItem to="/" icon={Home} label="Dashboard" />
          <NavItem to="/transactions" icon={Grid} label="Transactions" />
          <NavItem to="/budgets" icon={Wallet} label="Budgets" />
          <NavItem to="/categories" icon={PieChart} label="Categories" />
          <NavItem to="/profile" icon={User} label="Profile" />
          <button
            onClick={logout}
            className="mt-3 flex items-center gap-3 p-3 rounded-xl text-purple-200 hover:bg-white/5"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </nav>
      </div>
    </aside>
  );
}
