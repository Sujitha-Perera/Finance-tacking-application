import React, { useContext } from "react";
import { Search, Bell } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import { getInitials } from "../../utils/format";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <header className="flex items-center justify-between sticky top-0 z-10 px-6 py-4 glass border-b border-white/10">
      <div className="flex items-center gap-4 flex-1">
        <button className="lg:hidden p-2 rounded-md hover:bg-white/5 transition-colors">☰</button>
        <div className="relative hidden md:block flex-1 max-w-sm">
          <input
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 text-purple-100 placeholder:text-purple-400 ring-1 ring-white/10 focus:ring-2 focus:ring-violet-600 outline-none transition-all"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-purple-400" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md hover:bg-white/5 transition-colors text-purple-300 hover:text-purple-100">
          <Bell className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 flex items-center justify-center text-white font-semibold text-sm">
            {getInitials(user?.name)}
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-purple-100">{user?.name || "User"}</div>
            <div className="text-xs text-purple-400">Member</div>
          </div>
        </div>
      </div>
    </header>
  );
}
