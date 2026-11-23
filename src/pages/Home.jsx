import React from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-white/80 backdrop-blur-md border-b border-purple-100 ">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-2xl  text-white">
             <img
              src="/budgetly-logo.png"
              alt="Budgetly Logo"
              className="w-28 h-28 object-contain"
            />
          </div>

          <h1 className="text-2xl font-bold text-purple-700">
            Budget<span className="text-pink-500">ly</span>
          </h1>
        </div>

        <div className="flex gap-3">
          <Link
            to="/login"
            className="px-5 py-2 text-purple-700 font-semibold hover:text-pink-500"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold mb-5">
            💜 Smart Money Management
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Take control of your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              {" "}
              money
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            Budgetly helps you track your income, expenses and savings in one
            simple and beautiful dashboard.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              to="/signup"
              className="flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-xl hover:scale-105 transition"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/login"
              className="px-7 py-3 rounded-xl border border-purple-200 text-purple-700 font-semibold hover:bg-purple-50"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Preview Card */}
        <div className="relative">
          <div className="bg-white rounded-3xl shadow-2xl p-6 border border-purple-100">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Total Balance</p>
                <h2 className="text-3xl font-bold text-gray-900 mt-1">
                  ₹42,500
                </h2>
              </div>

              <div className="p-3 rounded-2xl bg-purple-100 text-purple-600">
                <Wallet size={28} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-2xl bg-green-50">
                <TrendingUp className="text-green-600" />
                <p className="text-sm text-gray-500 mt-2">Income</p>
                <h3 className="text-xl font-bold text-green-600">
                  ₹50,000
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-pink-50">
                <TrendingUp className="text-pink-600 rotate-180" />
                <p className="text-sm text-gray-500 mt-2">Expenses</p>
                <h3 className="text-xl font-bold text-pink-600">
                  ₹7,500
                </h3>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white">
              <div className="flex items-center gap-3">
                <PiggyBank size={30} />
                <div>
                  <p className="text-purple-100">Monthly Savings</p>
                  <h3 className="text-2xl font-bold">₹12,500</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-16 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Everything you need
          </h2>
          <p className="text-gray-500 mt-3">
            Manage your money with simple and powerful tools.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["Track Expenses", "Keep all your transactions organized."],
            ["Plan Your Budget", "Set monthly budgets and track progress."],
            ["Understand Spending", "Visualize your spending with charts."],
          ].map(([title, text]) => (
            <div
              key={title}
              className="bg-white p-7 rounded-2xl border border-purple-100 shadow-sm hover:shadow-xl transition"
            >
              <CheckCircle className="text-purple-600" size={30} />
              <h3 className="text-xl font-bold mt-4">{title}</h3>
              <p className="text-gray-500 mt-2">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;