import React, { useContext } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../components/ui/CustomButton";
import { User, Mail, LogOut } from "lucide-react";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-purple-100">Profile</h1>
          <p className="text-sm text-purple-300 mt-1">Manage your account settings</p>
        </div>

        <div className="glass p-8 max-w-md">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 flex items-center justify-center text-white text-2xl font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-purple-100">{user?.name || "User"}</h2>
              <p className="text-sm text-purple-300">Personal Account</p>
            </div>
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs text-purple-400">Full Name</p>
                <p className="text-sm text-purple-100">{user?.name || "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs text-purple-400">Email Address</p>
                <p className="text-sm text-purple-100">{user?.email || "—"}</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-8 px-4 py-3 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
