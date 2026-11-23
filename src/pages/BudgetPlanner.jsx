import React, { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Target,
  Utensils,
  ShoppingBag,
  Car,
  Zap,
  Film,
  HeartPulse,
  GraduationCap,
  MoreHorizontal,
  X,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import { useBudget } from "../context/BudgetContext";

const BudgetPlanner = () => {
  const {
    transactions,
    budgets,
    addBudget,
    updateBudget,
    deleteBudget,
  } = useBudget();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    category: "Food",
    budget: "",
  });

  const categories = [
    "Food",
    "Shopping",
    "Transport",
    "Bills",
    "Entertainment",
    "Health",
    "Education",
    "Other",
  ];

  const categoryIcons = {
    Food: Utensils,
    Shopping: ShoppingBag,
    Transport: Car,
    Bills: Zap,
    Entertainment: Film,
    Health: HeartPulse,
    Education: GraduationCap,
    Other: MoreHorizontal,
  };

  // Calculate actual spending from Transactions
  const budgetDetails = useMemo(() => {
    return budgets.map((budgetItem) => {
      const spent = transactions
        .filter(
          (transaction) =>
            transaction.type === "expense" &&
            transaction.category === budgetItem.category
        )
        .reduce(
          (sum, transaction) =>
            sum + Number(transaction.amount),
          0
        );

      const percentage =
        budgetItem.budget > 0
          ? (spent / budgetItem.budget) * 100
          : 0;

      return {
        ...budgetItem,
        spent,
        percentage,
      };
    });
  }, [budgets, transactions]);

  const totalBudget = budgetDetails.reduce(
    (sum, item) => sum + Number(item.budget),
    0
  );

  const totalSpent = budgetDetails.reduce(
    (sum, item) => sum + Number(item.spent),
    0
  );

  const remaining = totalBudget - totalSpent;

  const overallPercentage =
    totalBudget > 0
      ? Math.min((totalSpent / totalBudget) * 100, 100)
      : 0;

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      category: "Food",
      budget: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // ADD / UPDATE BUDGET
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.category || !form.budget) {
      alert("Please fill all fields.");
      return;
    }

    if (Number(form.budget) <= 0) {
      alert("Budget must be greater than 0.");
      return;
    }

    // Prevent duplicate categories
    const duplicate = budgets.some(
      (item) =>
        item.category === form.category &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("This category already has a budget.");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await updateBudget(editingId, {
          category: form.category,
          budget: Number(form.budget),
        });

        alert("Budget updated successfully.");
      } else {
        await addBudget({
          category: form.category,
          budget: Number(form.budget),
        });

        alert("Budget added successfully.");
      }

      resetForm();
    } catch (error) {
      console.log("Budget save error:", error);
    } finally {
      setSaving(false);
    }
  };

  // EDIT BUDGET
  const handleEdit = (budget) => {
    setForm({
      category: budget.category,
      budget: budget.budget,
    });

    setEditingId(budget.id);
    setShowForm(true);
  };

  // DELETE BUDGET
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this budget?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteBudget(id);

      alert("Budget deleted successfully.");
    } catch (error) {
      console.log("Delete budget error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7ff]">
      {/* SIDEBAR */}

      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* MAIN */}

      <main className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        {/* MOBILE HEADER */}

        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 bg-white rounded-lg shadow-sm"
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
            <p className="text-gray-500 text-sm">
              Plan your spending
            </p>

            <h1 className="text-3xl font-bold text-gray-800">
              Budget Planner
            </h1>

            <p className="text-gray-500 mt-1">
              Track your spending against your planned budget.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingId(null);
              setForm({
                category: "Food",
                budget: "",
              });
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg shadow-purple-200 hover:scale-105 transition"
          >
            <Plus size={20} />
            Add Budget
          </button>
        </div>

        {/* MONTHLY OVERVIEW */}

        <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Target size={24} />
                </div>

                <span className="font-medium">
                  Monthly Budget
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold">
                {formatMoney(totalBudget)}
              </h2>

              <p className="text-white/80 mt-2">
                Total planned budget
              </p>
            </div>

            <div className="md:text-right">
              <p className="text-white/80 text-sm">
                Remaining
              </p>

              <h3 className="text-2xl font-bold">
                {formatMoney(remaining)}
              </h3>

              <p className="text-white/80 text-sm mt-1">
                {formatMoney(totalSpent)} spent
              </p>
            </div>
          </div>

          {/* PROGRESS */}

          <div className="mt-7">
            <div className="flex justify-between text-sm mb-2">
              <span>Overall spending</span>

              <span>
                {Math.round(overallPercentage)}%
              </span>
            </div>

            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{
                  width: `${overallPercentage}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-purple-100 shadow-sm">
            <p className="text-gray-500 text-sm">
              Planned Categories
            </p>

            <h2 className="text-2xl font-bold text-purple-600 mt-2">
              {budgets.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-purple-100 shadow-sm">
            <p className="text-gray-500 text-sm">
              Total Budget
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mt-2">
              {formatMoney(totalBudget)}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-purple-100 shadow-sm">
            <p className="text-gray-500 text-sm">
              Total Spent
            </p>

            <h2 className="text-2xl font-bold text-pink-500 mt-2">
              {formatMoney(totalSpent)}
            </h2>
          </div>
        </div>

        {/* CATEGORY BUDGETS */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {budgetDetails.map((item) => {
            const Icon =
              categoryIcons[item.category] ||
              MoreHorizontal;

            const isOverBudget =
              item.spent > item.budget;

            const progress = Math.min(
              item.percentage,
              100
            );

            const remainingCategory =
              item.budget - item.spent;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 border border-purple-100 shadow-sm hover:shadow-md transition"
              >
                {/* TOP */}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-800">
                        {item.category}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {formatMoney(item.spent)} spent
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item.id)
                      }
                      className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                {/* AMOUNTS */}

                <div className="flex items-end justify-between mt-6">
                  <div>
                    <p className="text-xs text-gray-400">
                      Budget
                    </p>

                    <p className="font-bold text-gray-800">
                      {formatMoney(item.budget)}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-400">
                      {isOverBudget
                        ? "Over budget"
                        : "Remaining"}
                    </p>

                    <p
                      className={`font-bold ${
                        isOverBudget
                          ? "text-red-500"
                          : "text-green-600"
                      }`}
                    >
                      {formatMoney(
                        Math.abs(remainingCategory)
                      )}
                    </p>
                  </div>
                </div>

                {/* PROGRESS */}

                <div className="mt-4">
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOverBudget
                          ? "bg-red-500"
                          : "bg-gradient-to-r from-purple-600 to-pink-500"
                      }`}
                      style={{
                        width: `${progress}%`,
                      }}
                    />
                  </div>

                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray-500">
                      {Math.round(item.percentage)}%
                      used
                    </span>

                    {isOverBudget && (
                      <span className="text-xs font-semibold text-red-500">
                        Budget exceeded
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* EMPTY STATE */}

        {budgetDetails.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-purple-100">
            <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
              <Target size={28} />
            </div>

            <h3 className="font-bold text-gray-800 mt-4">
              No budgets yet
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Create your first category budget.
            </p>

            <button
              onClick={() => {
                setEditingId(null);
                setForm({
                  category: "Food",
                  budget: "",
                });
                setShowForm(true);
              }}
              className="mt-5 px-5 py-3 rounded-xl bg-purple-600 text-white font-semibold"
            >
              Create Budget
            </button>
          </div>
        )}
      </main>

      {/* ADD / EDIT MODAL */}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
            {/* HEADER */}

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {editingId
                    ? "Edit Budget"
                    : "Add Budget"}
                </h2>

                <p className="text-sm text-gray-500">
                  Set your category spending limit.
                </p>
              </div>

              <button
                onClick={resetForm}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* CATEGORY */}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-300"
                >
                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* BUDGET */}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Budget Amount
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    ₹
                  </span>

                  <input
                    type="number"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    min="1"
                    placeholder="5000"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-300"
                    required
                  />
                </div>
              </div>

              {/* BUTTONS */}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Budget"
                    : "Add Budget"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetPlanner;