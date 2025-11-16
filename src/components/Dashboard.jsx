import { formatCurrency } from "../utils/helpers";

export default function Dashboard({ transactions }) {
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = Math.abs(
    transactions.filter((t) => t.amount < 0).reduce((sum, t) => sum + t.amount, 0)
  );

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-600">Balance</h3>
        <p className="text-2xl font-bold mt-2">{formatCurrency(balance)}</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-600">Income</h3>
        <p className="text-xl font-bold mt-2 text-green-600">{formatCurrency(income)}</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-600">Expenses</h3>
        <p className="text-xl font-bold mt-2 text-red-600">{formatCurrency(expense)}</p>
      </div>
    </div>
  );
}
