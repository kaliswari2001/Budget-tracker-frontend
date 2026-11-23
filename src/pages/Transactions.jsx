import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  X,
} from "lucide-react";

import axios from "axios";
import api from "../api/apiinstance";
import Sidebar from "../components/Sidebar";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "Food",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    type: "expense",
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

  // JWT token configuration
  const getConfig = () => {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // Convert backend data to frontend format
  const formatTransaction = (transaction) => ({
    ...transaction,
    id: transaction._id || transaction.id,
    name: transaction.title || transaction.name,
    date: transaction.date
      ? new Date(transaction.date).toISOString().split("T")[0]
      : "",
  });

  // GET ALL TRANSACTIONS
  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/transactions",
        getConfig()
      );

      const data = response.data;

      const transactionList = Array.isArray(data)
        ? data
        : data.transactions || data.data || [];

      setTransactions(transactionList.map(formatTransaction));
    } catch (error) {
      console.log("Fetch error:", error);

      if (error.response?.status === 401) {
        alert("Please login again.");
        navigateToLogin();
      } else {
        alert(
          error.response?.data?.message ||
            "Unable to load transactions."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const navigateToLogin = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  // Load transactions when page opens
  useEffect(() => {
    fetchTransactions();
  }, []);

  // SEARCH AND FILTER
  const filteredTransactions = transactions
    .filter((transaction) =>
      (transaction.name || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((transaction) => {
      if (filter === "all") return true;
      return transaction.type === filter;
    })
    .sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    );

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      category: "Food",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      type: "expense",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // ADD / UPDATE TRANSACTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.amount ||
      Number(form.amount) <= 0 ||
      !form.date
    ) {
      alert("Please fill all required fields.");
      return;
    }

    // Backend model uses title, not name
    const transactionData = {
      title: form.name,
      amount: Number(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
    };

    try {
      setLoading(true);

      if (editingId) {
        await api.put(
          `/transactions/${editingId}`,
          transactionData,
          getConfig()
        );

        alert("Transaction updated successfully!");
      } else {
        await api.post(
          "/transactions/add",
          transactionData,
          getConfig()
        );

        alert("Transaction added successfully!");
      }

      await fetchTransactions();
      resetForm();
    } catch (error) {
      console.log("Save error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to save transaction."
      );
    } finally {
      setLoading(false);
    }
  };

  // EDIT TRANSACTION
  const handleEdit = (transaction) => {
    setForm({
      name: transaction.name,
      category: transaction.category,
      amount: transaction.amount,
      date: transaction.date,
      type: transaction.type,
    });

    setEditingId(transaction.id);
    setShowForm(true);
  };

  // DELETE TRANSACTION
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      await api.delete(
        `/transactions/${id}`,
        getConfig()
      );

      alert("Transaction deleted successfully!");

      await fetchTransactions();
    } catch (error) {
      console.log("Delete error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to delete transaction."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7ff]">
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <main className="lg:ml-64 p-4 sm:p-6 lg:p-8">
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

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-gray-500 text-sm">
              Manage your money
            </p>

            <h1 className="text-3xl font-bold text-gray-800">
              Transactions
            </h1>

            <p className="text-gray-500 mt-1">
              Add, edit and track your income and expenses.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingId(null);
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg shadow-purple-200 hover:scale-105 transition"
          >
            <Plus size={20} />
            Add Transaction
          </button>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-purple-100 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search transaction..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            <div className="flex gap-2">
              {[
                ["all", "All"],
                ["income", "Income"],
                ["expense", "Expense"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  onClick={() => setFilter(value)}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    filter === value
                      ? "bg-purple-600 text-white"
                      : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TRANSACTIONS LIST */}
        <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden">
          <div className="p-5 border-b">
            <h2 className="text-lg font-bold text-gray-800">
              All Transactions
            </h2>

            <p className="text-sm text-gray-500">
              {filteredTransactions.length} transaction
              {filteredTransactions.length !== 1 ? "s" : ""}
            </p>
          </div>

          {loading && transactions.length === 0 ? (
            <div className="p-12 text-center text-purple-600">
              Loading transactions...
            </div>
          ) : filteredTransactions.length > 0 ? (
            <div className="divide-y">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-purple-50/40 transition"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl ${
                        transaction.type === "income"
                          ? "bg-green-100 text-green-600"
                          : "bg-pink-100 text-pink-600"
                      }`}
                    >
                      {transaction.type === "income" ? (
                        <ArrowUpRight size={22} />
                      ) : (
                        <ArrowDownRight size={22} />
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {transaction.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {transaction.category} •{" "}
                        {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <p
                      className={`font-bold text-lg ${
                        transaction.type === "income"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatMoney(transaction.amount)}
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(transaction)}
                        className="p-2 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(transaction.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-4">
                <Search size={28} />
              </div>

              <h3 className="font-semibold text-gray-800">
                No transactions found
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                Try adding a new transaction.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* ADD / EDIT MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {editingId ? "Edit Transaction" : "Add Transaction"}
                </h2>

                <p className="text-sm text-gray-500">
                  Enter your transaction details
                </p>
              </div>

              <button
                onClick={resetForm}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Eg: Grocery shopping"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    ₹
                  </span>

                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="0"
                    min="1"
                    className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Type
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        type: "income",
                        category: "Income",
                      })
                    }
                    className={`py-3 rounded-xl font-semibold border ${
                      form.type === "income"
                        ? "bg-green-500 text-white border-green-500"
                        : "border-gray-200 text-gray-600"
                    }`}
                  >
                    Income
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        type: "expense",
                        category: "Food",
                      })
                    }
                    className={`py-3 rounded-xl font-semibold border ${
                      form.type === "expense"
                        ? "bg-pink-500 text-white border-pink-500"
                        : "border-gray-200 text-gray-600"
                    }`}
                  >
                    Expense
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  disabled={form.type === "income"}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300 disabled:bg-gray-100"
                >
                  {form.type === "income" ? (
                    <option value="Income">Income</option>
                  ) : (
                    categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300"
                  required
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:opacity-90 disabled:opacity-60"
                >
                  {loading
                    ? "Please wait..."
                    : editingId
                    ? "Update"
                    : "Add Transaction"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;