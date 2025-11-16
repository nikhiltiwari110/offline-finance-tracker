// src/components/TransactionForm.jsx
import { useEffect, useState } from "react";
import { uid } from "../utils/helpers";

const initialForm = {
  id: null,
  type: "expense",
  amount: "",
  category: "",
  date: "",
  note: "",
};

export default function TransactionForm({ onAdd, onUpdate, editing, onCancelEdit }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editing) {
      // prefill form from editing object
      setForm({
        id: editing.id,
        type: editing.amount < 0 ? "expense" : "income",
        amount: Math.abs(editing.amount),
        category: editing.category || "",
        date: editing.date ? editing.date.split(".")[0] : "",
        note: editing.note || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [editing]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.amount || !form.category) return alert("Please fill amount and category.");

    const numeric = parseFloat(form.amount);
    if (Number.isNaN(numeric)) return alert("Enter valid amount.");

    const tx = {
      id: form.id || uid(),
      amount: form.type === "expense" ? -Math.abs(numeric) : Math.abs(numeric),
      category: form.category,
      date: form.date ? new Date(form.date).toISOString() : new Date().toISOString(),
      note: form.note || "",
    };

    if (form.id) {
      onUpdate(tx);
    } else {
      onAdd(tx);
    }

    setForm(initialForm);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-bold">{form.id ? "Edit Transaction" : "Add Transaction"}</h2>

      <div>
        <label className="font-medium block">Type</label>
        <select name="type" value={form.type} onChange={handleChange} className="w-full border p-2 rounded-lg mt-1">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div>
        <label className="font-medium block">Amount</label>
        <input
          name="amount"
          type="number"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mt-1"
          placeholder="e.g. 500"
        />
      </div>

      <div>
        <label className="font-medium block">Category</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mt-1"
          placeholder="e.g. Food, Travel"
        />
      </div>

      <div>
        <label className="font-medium block">Date</label>
        <input
          name="date"
          type="datetime-local"
          value={form.date}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mt-1"
        />
      </div>

      <div>
        <label className="font-medium block">Note (optional)</label>
        <input
          name="note"
          value={form.note}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mt-1"
          placeholder="Short note"
        />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="flex-1 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
          {form.id ? "Update" : "Add"}
        </button>

        {form.id && (
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              if (typeof onCancelEdit === "function") onCancelEdit();
            }}
            className="px-4 py-2 rounded-lg border"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
