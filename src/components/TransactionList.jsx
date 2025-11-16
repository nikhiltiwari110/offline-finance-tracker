// src/components/TransactionList.jsx
import { formatCurrency } from "../utils/helpers";

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mt-4">
      <h2 className="text-xl font-semibold mb-3">Transactions</h2>

      {!transactions.length ? (
        <p className="text-gray-500">No transactions yet.</p>
      ) : (
        <ul className="divide-y">
          {transactions.map((tx) => (
            <li key={tx.id} className="py-3 flex justify-between items-start">
              <div>
                <p className="font-semibold">{tx.category}</p>
                <p className="text-sm text-gray-500">{tx.note}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(tx.date).toLocaleString()}</p>
              </div>

              <div className="text-right">
                <p className={`font-bold ${tx.amount < 0 ? "text-red-600" : "text-green-600"}`}>
                  {formatCurrency(tx.amount)}
                </p>

                <div className="mt-2 flex gap-2 justify-end">
                  <button
                    onClick={() => onEdit(tx)}
                    className="px-2 py-1 text-xs bg-yellow-500 text-white rounded hover:opacity-90"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      if (confirm("Delete this transaction?")) onDelete(tx.id);
                    }}
                    className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:opacity-90"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
