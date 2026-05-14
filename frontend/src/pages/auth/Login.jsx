import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, BarChart3, LineChart, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import CustomButton from "../../components/ui/CustomButton";
import CustomInput from "../../components/ui/CustomInput";
import { AuthContext } from "../../context/AuthContext";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { login } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success("Logged in successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Sign in and continue managing your money with clarity."
      description="Track income, set budgets, review transactions, and see where every expense is going from one clean dashboard."
      highlights={[
        {
          kicker: "Insight",
          title: "Always know your balance",
          text: "Get a quick snapshot of cash flow, spending trends, and budget progress.",
        },
        {
          kicker: "Control",
          title: "Keep budgets on target",
          text: "Review categories and catch overspending before it becomes a problem.",
        },
        {
          kicker: "Security",
          title: "Private and protected",
          text: "Your finance data stays tied to your account with secure sign-in.",
        },
      ]}
      footer={
        <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-violet-500/20 p-2 text-violet-200">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span>Secure login for returning users</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-fuchsia-500/20 p-2 text-fuchsia-200">
              <LineChart className="h-4 w-4" />
            </div>
            <span>Instant access to your dashboard and reports</span>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-violet-200">
            <BarChart3 className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-semibold text-white">Sign in to your account</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Use your email and password to open the dashboard, review your spending, and keep your finances organized.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-left">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Email address</label>
            <CustomInput type="email" placeholder="you@example.com" {...register("email")} />
            {errors.email && <div className="mt-1 text-xs text-red-400">{errors.email.message}</div>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Password</label>
            <div className="relative">
              <CustomInput
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-purple-100 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && <div className="mt-1 text-xs text-red-400">{errors.password.message}</div>}
          </div>

          <CustomButton type="submit" loading={isSubmitting} className="w-full justify-center py-3">
            Sign In
          </CustomButton>
        </form>

        <div className="border-t border-white/10 pt-4 text-center">
          <p className="text-sm text-slate-300">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-violet-400 hover:text-violet-300">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
