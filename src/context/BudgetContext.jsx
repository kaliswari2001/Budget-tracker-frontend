import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import api from "../api/apiinstance";

const BudgetContext = createContext();

export const BudgetProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);

  // JWT configuration
  const getConfig = () => {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const formatTransaction = (item) => ({
  ...item,
  id: item._id || item.id,
  name: item.title || item.name,
  amount: Number(item.amount),
  type: item.type?.toLowerCase(),
  date: item.date
    ? new Date(item.date).toISOString().split("T")[0]
    : "",
});

  // ==============================
  // GET TRANSACTIONS
  // ==============================

  const fetchTransactions = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setTransactions([]);
      return;
    }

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

      setTransactions(
        transactionList.map(formatTransaction)
      );
    } catch (error) {
      console.log("Fetch transactions error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        setTransactions([]);
        setBudgets([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // ==============================
  // GET BUDGETS
  // ==============================

  const fetchBudgets = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setBudgets([]);
      return;
    }

    try {
      const response = await api.get(
        "/budgets",
        getConfig()
      );

      const data = response.data;

      const budgetList = Array.isArray(data)
        ? data
        : data.budgets || data.data || [];

      setBudgets(
        budgetList.map(formatBudget)
      );
    } catch (error) {
      console.log("Fetch budgets error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        setTransactions([]);
        setBudgets([]);
      }
    }
  }, []);

  // ==============================
  // FETCH DATA WHEN LOGIN / LOAD
  // ==============================

  useEffect(() => {
    const loadData = async () => {
      await fetchTransactions();
      await fetchBudgets();
    };

    loadData();

    window.addEventListener("authChanged", loadData);

    return () => {
      window.removeEventListener(
        "authChanged",
        loadData
      );
    };
  }, [fetchTransactions, fetchBudgets]);

  // ==============================
  // ADD TRANSACTION
  // ==============================

  const addTransaction = async (transaction) => {
    try {
      const transactionData = {
        title:
          transaction.name || transaction.title,
        amount: Number(transaction.amount),
        category: transaction.category,
        type: transaction.type,
        date: transaction.date,
      };

      await api.post(
        "/transactions/add",
        transactionData,
        getConfig()
      );

      await fetchTransactions();
    } catch (error) {
      console.log(
        "Add transaction error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to add transaction."
      );

      throw error;
    }
  };

  // ==============================
  // UPDATE TRANSACTION
  // ==============================

  const updateTransaction = async (
    id,
    updatedTransaction
  ) => {
    try {
      const transactionData = {
        title:
          updatedTransaction.name ||
          updatedTransaction.title,
        amount: Number(updatedTransaction.amount),
        category: updatedTransaction.category,
        type: updatedTransaction.type,
        date: updatedTransaction.date,
      };

      await api.put(
        `/transactions/${id}`,
        transactionData,
        getConfig()
      );

      await fetchTransactions();
    } catch (error) {
      console.log(
        "Update transaction error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to update transaction."
      );

      throw error;
    }
  };

  // ==============================
  // DELETE TRANSACTION
  // ==============================

  const deleteTransaction = async (id) => {
    try {
      await api.delete(
        `/transactions/${id}`,
        getConfig()
      );

      await fetchTransactions();
    } catch (error) {
      console.log(
        "Delete transaction error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to delete transaction."
      );

      throw error;
    }
  };

  // ==============================
  // ADD BUDGET
  // ==============================

  const addBudget = async (budget) => {
    try {
      const budgetData = {
        category: budget.category,
        budget: Number(budget.budget),
      };

      await api.post(
        "/budgets/add",
        budgetData,
        getConfig()
      );

      await fetchBudgets();
    } catch (error) {
      console.log(
        "Add budget error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to add budget."
      );

      throw error;
    }
  };

  // ==============================
  // UPDATE BUDGET
  // ==============================

  const updateBudget = async (
    id,
    updatedBudget
  ) => {
    try {
      const budgetData = {
        category: updatedBudget.category,
        budget: Number(updatedBudget.budget),
      };

      await api.put(
        `/budgets/${id}`,
        budgetData,
        getConfig()
      );

      await fetchBudgets();
    } catch (error) {
      console.log(
        "Update budget error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to update budget."
      );

      throw error;
    }
  };

  // ==============================
  // DELETE BUDGET
  // ==============================

  const deleteBudget = async (id) => {
    try {
      await api.delete(
        `/budgets/${id}`,
        getConfig()
      );

      await fetchBudgets();
    } catch (error) {
      console.log(
        "Delete budget error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to delete budget."
      );

      throw error;
    }
  };

  // ==============================
  // CALCULATIONS
  // ==============================

  const totalIncome = transactions
    .filter(
      (item) => item.type === "income"
    )
    .reduce(
      (total, item) =>
        total + Number(item.amount),
      0
    );

  const totalExpenses = transactions
    .filter(
      (item) => item.type === "expense"
    )
    .reduce(
      (total, item) =>
        total + Number(item.amount),
      0
    );

  const totalBalance =
    totalIncome - totalExpenses;

  const totalSavings = totalBalance;

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        budgets,
        loading,

        fetchTransactions,
        fetchBudgets,

        addTransaction,
        updateTransaction,
        deleteTransaction,

        addBudget,
        updateBudget,
        deleteBudget,

        totalIncome,
        totalExpenses,
        totalBalance,
        totalSavings,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => {
  return useContext(BudgetContext);
};