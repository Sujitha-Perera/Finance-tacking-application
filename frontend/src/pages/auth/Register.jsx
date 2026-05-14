import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../components/ui/CustomButton";
import CustomInput from "../../components/ui/CustomInput";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import { ArrowRight, CheckCircle2, Users, WalletCards, Eye, EyeOff } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Register() {
  const { register: registerUser } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <AuthLayout
      eyebrow="Start here"
      title="Create your account and build a clearer view of your finances."
      description="Register once and start logging income, organizing expenses, setting budgets, and watching your money move in real time."
      highlights={[
        {
          kicker: "Step 1",
          title: "Create your profile",
          text: "Add your name and email to personalize the finance workspace.",
        },
        {
          kicker: "Step 2",
          title: "Organize spending",
          text: "Group transactions by category and keep budgets easier to manage.",
        },
        {
          kicker: "Step 3",
          title: "See progress fast",
          text: "Use charts and summaries to check where your money is going.",
        },
      ]}
      footer={
        <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-emerald-500/20 p-2 text-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <span>Fast signup for a better money routine</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-blue-500/20 p-2 text-blue-200">
              <Users className="h-4 w-4" />
            </div>
            <span>
              Built for personal budgets and shared financial planning
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-fuchsia-500/20 p-2 text-fuchsia-200">
              <ArrowRight className="h-4 w-4" />
            </div>
            <span>Register once, then jump straight into your dashboard</span>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-fuchsia-200">
            <WalletCards className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-semibold text-white">
            Create an account
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Set up your finance profile in a minute and start tracking budgets,
            transactions, and savings goals from day one.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-left">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Full name
            </label>
            <CustomInput placeholder="John Doe" {...register("name")} />
            {errors.name && (
              <div className="mt-1 text-xs text-red-400">
                {errors.name.message}
              </div>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Email address
            </label>
            <CustomInput
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <div className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </div>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Password
            </label>
            <div className="relative">
              <CustomInput
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-purple-100 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <div className="mt-1 text-xs text-red-400">
                {errors.password.message}
              </div>
            )}
          </div>
          <CustomButton
            type="submit"
            loading={isSubmitting}
            className="w-full justify-center py-3"
          >
            Create account
          </CustomButton>
        </form>

        <div className="border-t border-white/10 pt-4 text-center">
          <p className="text-sm text-slate-300">
            Already have an account?{" "}
            <a href="/login" className="font-semibold text-violet-400 hover:text-violet-300">
              Login here
            </a>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
