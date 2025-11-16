import { useEffect, useState } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Dashboard from "./components/Dashboard";
import Charts from "./components/Charts";

import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from "./db/localDB";

import { exportCSV } from "./utils/helpers";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const data = getTransactions();
    setTransactions(data);
  }, []);

  function handleAdd(tx) {
    const updated = addTransaction(tx);
    setTransactions(updated);
  }

  function handleUpdate(updatedTx) {
    const updated = updateTransaction(updatedTx);
    setTransactions(updated);
    setEditing(null);
  }

  function handleDelete(id) {
    const updated = deleteTransaction(id);
    setTransactions(updated);

    if (editing && editing.id === id) setEditing(null);
  }

  function handleEdit(tx) {
    setEditing(tx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditing(null);
  }

  return (
    <div className="max-w-4xl mx-auto p-4 text-gray-900 dark:text-black-200">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Offline Finance Tracker</h1>

        {/* Dark Mode Toggle */}
        <button
          onClick={() =>
            document.documentElement.classList.toggle("dark")
          }
          className="bg-gray-800 text-white px-4 py-2 rounded-lg dark:bg-yellow-400 dark:text-black"
        >
          Toggle Dark Mode
        </button>
      </div>

      {/* Export CSV */}
      <button
        onClick={() => exportCSV(transactions)}
        className="mb-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
      >
        Export CSV
      </button>

      {/* Summary */}
      <Dashboard transactions={transactions} />

      {/* Add + List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TransactionForm
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          editing={editing}
          onCancelEdit={cancelEdit}
        />

        <TransactionList
          transactions={transactions}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Charts */}
      <Charts transactions={transactions} />
    </div>
  );
}
