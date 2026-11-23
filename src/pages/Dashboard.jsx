import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import VoiceTransaction from "../components/VoiceTransaction";

import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import Sidebar from "../components/Sidebar";
import { useBudget } from "../context/BudgetContext";
import Footer from "../components/Footer";

const Dashboard = () => {
  // Get logged-in username
  const username = localStorage.getItem("username") || "User";

  const {
    transactions,
    budgets,
    totalIncome,
    totalExpenses,
    totalBalance,
    totalSavings,
  } = useBudget();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ---------------- MONTHLY CHART ----------------

  const monthlyData = useMemo(() => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    return months.map((month, index) => {
      const income = transactions
        .filter(
          (item) =>
            item.type === "income" &&
            new Date(item.date).getMonth() === index
        )
        .reduce(
          (sum, item) => sum + Number(item.amount),
          0
        );

      const expense = transactions
        .filter(
          (item) =>
            item.type === "expense" &&
            new Date(item.date).getMonth() === index
        )
        .reduce(
          (sum, item) => sum + Number(item.amount),
          0
        );

      return {
        month,
        income,
        expense,
      };
    });
  }, [transactions]);

  // ---------------- EXPENSE CATEGORY CHART ----------------

  const categoryData = useMemo(() => {
    const categoryTotals = {};

    transactions
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        if (!categoryTotals[item.category]) {
          categoryTotals[item.category] = 0;
        }

        categoryTotals[item.category] += Number(item.amount);
      });

    return Object.entries(categoryTotals).map(
      ([name, value]) => ({
        name,
        value,
      })
    );
  }, [transactions]);

  const chartColors = [
    "#7C3AED",
    "#EC4899",
    "#A855F7",
    "#F472B6",
    "#C084FC",
    "#9333EA",
  ];

  // ---------------- BUDGET ----------------

  const totalBudget = budgets.reduce(
    (sum, item) => sum + Number(item.budget),
    0
  );

  const budgetPercentage =
    totalBudget > 0
      ? Math.min(
          (totalExpenses / totalBudget) * 100,
          100
        )
      : 0;

  // ---------------- RECENT TRANSACTIONS ----------------

  const recentTransactions = [...transactions]
    .sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    )
    .slice(0, 5);

  // ---------------- FORMAT MONEY ----------------

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-[#faf7ff]">

      {/* SIDEBAR */}

      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* MAIN CONTENT */}

      <main className="lg:ml-64 p-4 sm:p-6 lg:p-8">

        {/* MOBILE HEADER */}

        <div className="flex items-center justify-between mb-6 lg:hidden">

          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-white shadow-sm"
          >
            ☰
          </button>

          <h1 className="text-xl font-bold text-purple-700">
            Budgetly
          </h1>

          <div className="w-8" />
        </div>

        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>

            {/* DYNAMIC USERNAME */}

            <p className="text-gray-500 text-lg">
              Welcome back,{" "}
              <span className="font-semibold text-purple-600">
                {username}
              </span>{" "}
              👋
            </p>

            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-1">
              Here's your financial overview.
            </p>

          </div>

          <Link
            to="/transactions"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-purple-200 hover:scale-105 transition"
          >
            <Plus size={20} />
            Add Transaction
          </Link>

        </div>

        {/* STAT CARDS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {/* BALANCE */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">

            <div className="flex items-center justify-between">

              <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
                <IndianRupee size={22} />
              </div>

              <TrendingUp
                size={20}
                className="text-green-500"
              />

            </div>

            <p className="text-gray-500 text-sm mt-5">
              Total Balance
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mt-1">
              {formatMoney(totalBalance)}
            </h2>

          </div>

          {/* INCOME */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">

            <div className="flex items-center justify-between">

              <div className="p-3 rounded-xl bg-green-100 text-green-600">
                <TrendingUp size={22} />
              </div>

              <ArrowUpRight
                size={20}
                className="text-green-500"
              />

            </div>

            <p className="text-gray-500 text-sm mt-5">
              Total Income
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mt-1">
              {formatMoney(totalIncome)}
            </h2>

          </div>

          {/* EXPENSE */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">

            <div className="flex items-center justify-between">

              <div className="p-3 rounded-xl bg-red-100 text-red-500">
                <TrendingDown size={22} />
              </div>

              <ArrowDownRight
                size={20}
                className="text-red-500"
              />

            </div>

            <p className="text-gray-500 text-sm mt-5">
              Total Expenses
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mt-1">
              {formatMoney(totalExpenses)}
            </h2>

          </div>

          {/* SAVINGS */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">

            <div className="flex items-center justify-between">

              <div className="p-3 rounded-xl bg-pink-100 text-pink-600">
                <Target size={22} />
              </div>

              <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                Savings
              </span>

            </div>

            <p className="text-gray-500 text-sm mt-5">
              Total Savings
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mt-1">
              {formatMoney(totalSavings)}
            </h2>

          </div>

        </div>

        {/* CHARTS */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

          {/* BAR CHART */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">

            <div className="mb-5">

              <h2 className="text-lg font-bold text-gray-800">
                Income vs Expenses
              </h2>

              <p className="text-sm text-gray-500">
                Monthly financial activity
              </p>

            </div>

            <div className="w-full h-[300px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart data={monthlyData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip
                    formatter={(value) =>
                      formatMoney(value)
                    }
                  />

                  <Bar
                    dataKey="income"
                    name="Income"
                    fill="#7C3AED"
                    radius={[6, 6, 0, 0]}
                  />

                  <Bar
                    dataKey="expense"
                    name="Expense"
                    fill="#EC4899"
                    radius={[6, 6, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* PIE CHART */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">

            <div className="mb-5">

              <h2 className="text-lg font-bold text-gray-800">
                Expense by Category
              </h2>

              <p className="text-sm text-gray-500">
                Where your money is going
              </p>

            </div>

            <div className="w-full h-[300px]">

              {categoryData.length > 0 ? (

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <PieChart>

                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      outerRadius={95}
                      label
                    >

                      {categoryData.map(
                        (entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              chartColors[
                                index %
                                  chartColors.length
                              ]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip
                      formatter={(value) =>
                        formatMoney(value)
                      }
                    />

                    <Legend />

                  </PieChart>

                </ResponsiveContainer>

              ) : (

                <div className="h-full flex items-center justify-center text-gray-400">
                  No expense data available
                </div>

              )}

            </div>

          </div>

        </div>

        {/* VOICE TRANSACTION */}

        <div className="mb-8">
          <VoiceTransaction />
        </div>

        {/* BOTTOM SECTION */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* RECENT TRANSACTIONS */}

          <div className="bg-white rounded-2xl shadow-sm border border-purple-100">

            <div className="flex items-center justify-between p-5 border-b">

              <div>

                <h2 className="text-lg font-bold text-gray-800">
                  Recent Transactions
                </h2>

                <p className="text-sm text-gray-500">
                  Your latest activity
                </p>

              </div>

              <Link
                to="/transactions"
                className="text-purple-600 text-sm font-semibold hover:text-pink-500"
              >
                View All
              </Link>

            </div>

            <div className="divide-y">

              {recentTransactions.length > 0 ? (

                recentTransactions.map(
                  (transaction) => (

                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4"
                    >

                      <div className="flex items-center gap-3">

                        <div
                          className={`p-3 rounded-xl ${
                            transaction.type ===
                            "income"
                              ? "bg-green-100 text-green-600"
                              : "bg-pink-100 text-pink-600"
                          }`}
                        >

                          {transaction.type ===
                          "income" ? (
                            <ArrowUpRight
                              size={18}
                            />
                          ) : (
                            <ArrowDownRight
                              size={18}
                            />
                          )}

                        </div>

                        <div>

                          <h3 className="font-semibold text-gray-800">
                            {transaction.name}
                          </h3>

                          <p className="text-xs text-gray-500">
                            {transaction.category} •{" "}
{new Date(transaction.date).toLocaleDateString("en-IN")}
                          </p>

                        </div>

                      </div>

                      <p
                        className={`font-bold ${
                          transaction.type ===
                          "income"
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >

                        {transaction.type ===
                        "income"
                          ? "+"
                          : "-"}

                        {formatMoney(
                          transaction.amount
                        )}

                      </p>

                    </div>

                  )
                )

              ) : (

                <p className="p-6 text-center text-gray-400">
                  No transactions yet
                </p>

              )}

            </div>

          </div>

          {/* BUDGET OVERVIEW */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">

            <div className="flex items-center justify-between mb-5">

              <div>

                <h2 className="text-lg font-bold text-gray-800">
                  Budget Overview
                </h2>

                <p className="text-sm text-gray-500">
                  Your spending progress
                </p>

              </div>

              <Target className="text-purple-600" />

            </div>

            <div className="flex justify-between mb-2">

              <span className="text-sm text-gray-500">
                Spent
              </span>

              <span className="font-semibold text-gray-800">
                {formatMoney(totalExpenses)} /{" "}
                {formatMoney(totalBudget)}
              </span>

            </div>

            <div className="w-full h-3 bg-purple-100 rounded-full overflow-hidden">

              <div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full transition-all"
                style={{
                  width: `${budgetPercentage}%`,
                }}
              />

            </div>

            <div className="flex justify-between mt-3 text-sm">

              <span className="text-gray-500">
                {Math.round(
                  budgetPercentage
                )}
                % used
              </span>

              <span
                className={`font-semibold ${
                  totalExpenses > totalBudget
                    ? "text-red-500"
                    : "text-green-600"
                }`}
              >

                {totalExpenses > totalBudget
                  ? "Budget exceeded"
                  : `${formatMoney(
                      totalBudget -
                        totalExpenses
                    )} remaining`}

              </span>

            </div>

            <Link
              to="/budget-planner"
              className="block text-center mt-6 py-3 rounded-xl bg-purple-50 text-purple-700 font-semibold hover:bg-purple-100 transition"
            >
              Manage Budget
            </Link>

          </div>

        </div>

        {/* FOOTER */}

        <Footer />

      </main>
    </div>
  );
};

export default Dashboard;