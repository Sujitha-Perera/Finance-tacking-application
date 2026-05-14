import React, { useState, useEffect, useContext } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import PieChartCard from "../../components/charts/PieChartCard";
import BarChartCard from "../../components/charts/BarChartCard";
import AreaChartCard from "../../components/charts/AreaChartCard";
import LineChartCard from "../../components/charts/LineChartCard";
import CustomCard from "../../components/ui/CustomCard";
import Loader from "../../components/ui/Loader";
import {
  dashboardService,
  transactionService,
  budgetService,
} from "../../services/apiService";
import { AuthContext } from "../../context/AuthContext";
import { currency, percentage } from "../../utils/format";
import toast from "react-hot-toast";
import { TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";

const MONTH_LABEL = new Intl.DateTimeFormat("en-US", { month: "short" });

function toMonthKey(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function buildChartData(transactions, budgets) {
  const expensesByCategory = new Map();
  const monthly = new Map();

  transactions.forEach((transaction) => {
    const amount = Number(transaction.amount) || 0;
    const monthKey = toMonthKey(transaction.date);
    const currentMonth = monthly.get(monthKey) || {
      income: 0,
      expense: 0,
      budget: 0,
    };

    if (transaction.type === "income") {
      currentMonth.income += amount;
    } else {
      currentMonth.expense += amount;
      const categoryName =
        transaction.Category?.name || transaction.category || "Uncategorized";
      expensesByCategory.set(
        categoryName,
        (expensesByCategory.get(categoryName) || 0) + amount,
      );
    }

    if (monthKey) {
      monthly.set(monthKey, currentMonth);
    }
  });

  budgets.forEach((budget) => {
    const monthKey = toMonthKey(`${budget.month}-01`);
    if (!monthKey) return;
    const currentMonth = monthly.get(monthKey) || {
      income: 0,
      expense: 0,
      budget: 0,
    };
    currentMonth.budget += Number(budget.limit) || 0;
    monthly.set(monthKey, currentMonth);
  });

  const sortedMonths = [...monthly.keys()].sort();
  const recentMonths = sortedMonths.slice(-6);

  const barData = recentMonths.map((monthKey) => {
    const monthData = monthly.get(monthKey) || { income: 0, expense: 0 };
    const monthDate = new Date(`${monthKey}-01`);
    return {
      name: MONTH_LABEL.format(monthDate),
      income: monthData.income,
      expense: monthData.expense,
    };
  });

  const areaData = recentMonths.map((monthKey) => {
    const monthData = monthly.get(monthKey) || { expense: 0, budget: 0 };
    const monthDate = new Date(`${monthKey}-01`);
    return {
      name: MONTH_LABEL.format(monthDate),
      budget: monthData.budget,
      actual: monthData.expense,
    };
  });

  let runningBalance = 0;
  const lineData = recentMonths.map((monthKey) => {
    const monthData = monthly.get(monthKey) || { income: 0, expense: 0 };
    runningBalance += monthData.income - monthData.expense;
    const monthDate = new Date(`${monthKey}-01`);
    return {
      name: MONTH_LABEL.format(monthDate),
      value: runningBalance,
    };
  });

  const pieData = [...expensesByCategory.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  return {
    pieData,
    barData,
    areaData,
    lineData,
  };
}

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [allTransactions, setAllTransactions] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [summaryRes, transRes, budgetRes] = await Promise.all([
        dashboardService.getSummary().catch(() => ({ data: {} })),
        transactionService.list().catch(() => ({ data: {} })),
        budgetService.list().catch(() => ({ data: {} })),
      ]);

      setSummary(summaryRes.data || {});
      const allTransactions = transRes.data?.transactions || [];
      setAllTransactions(allTransactions);
      setRecentTransactions(
        [...allTransactions]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 5),
      );
      setBudgets(budgetRes.data?.budgets || []);
    } catch (error) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  const totalIncome = Number(summary?.totalIncome) || 0;
  const totalExpenses = Number(summary?.totalExpenses) || 0;
  const balance = totalIncome - totalExpenses;
  const totalBudgetLimit = budgets.reduce(
    (acc, budget) => acc + (Number(budget.limit) || 0),
    0,
  );
  const budgetUsage = percentage(totalExpenses, totalBudgetLimit);
  const { pieData, barData, areaData, lineData } = buildChartData(
    allTransactions,
    budgets,
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-bold text-purple-100">
              Welcome back, {user?.name?.split(" ")[0]}!
            </h1>
            <p className="text-purple-300 mt-2">
              Here's your financial overview
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <CustomCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">Total Income</p>
                <p className="text-2xl font-semibold text-emerald-400 mt-2">
                  {currency(totalIncome)}
                </p>
              </div>
              <div className="p-3 bg-emerald-500/20 rounded-xl">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CustomCard>

          <CustomCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">Total Expenses</p>
                <p className="text-2xl font-semibold text-red-400 mt-2">
                  {currency(totalExpenses)}
                </p>
              </div>
              <div className="p-3 bg-red-500/20 rounded-xl">
                <TrendingDown className="w-6 h-6 text-red-400" />
              </div>
            </div>
          </CustomCard>

          <CustomCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">Balance</p>
                <p
                  className={`text-2xl font-semibold mt-2 ${
                    balance >= 0 ? "text-violet-400" : "text-red-400"
                  }`}
                >
                  {currency(balance)}
                </p>
              </div>
              <div className="p-3 bg-violet-500/20 rounded-xl">
                <Wallet className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CustomCard>

          <CustomCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm">Budget Usage</p>
                <p className="text-2xl font-semibold text-amber-400 mt-2">
                  {Math.min(budgetUsage, 999)}%
                </p>
              </div>
              <div className="p-3 bg-amber-500/20 rounded-xl">
                <Target className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CustomCard>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <PieChartCard data={pieData} title="Expense by Category" />
            <BarChartCard data={barData} title="Monthly Income vs Expense" />
            <AreaChartCard data={areaData} title="Budget vs Actual" />
            <LineChartCard data={lineData} title="Financial Trend" />
          </div>

          {/* Recent Transactions */}
          <div className="glass p-6 h-fit">
            <h3 className="text-lg font-semibold text-purple-100 mb-4">
              Recent Transactions
            </h3>
            <div className="space-y-3">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((trans) => (
                  <div
                    key={trans.id}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-purple-100">
                        {trans.title}
                      </p>
                      <p className="text-xs text-purple-400">
                        {trans.Category?.name ||
                          trans.category ||
                          "Uncategorized"}
                      </p>
                    </div>
                    <p
                      className={`font-semibold ${
                        trans.type === "income"
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      {trans.type === "income" ? "+" : "-"}
                      {currency(trans.amount)}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-purple-400 text-center py-4">
                  No transactions yet
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
