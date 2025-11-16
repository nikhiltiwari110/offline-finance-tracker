import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

export default function Charts({ transactions }) {
  const income = transactions.filter((t) => t.amount > 0);
  const expenses = transactions.filter((t) => t.amount < 0);

  const pieData = [
    { name: "Income", value: income.reduce((s, t) => s + t.amount, 0) },
    { name: "Expenses", value: Math.abs(expenses.reduce((s, t) => s + t.amount, 0)) },
  ];

  const COLORS = ["#4ade80", "#f87171"];

  // Monthly chart
  const monthlyTotals = {};
  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("en-US", { month: "short" });
    monthlyTotals[month] = (monthlyTotals[month] || 0) + t.amount;
  });

  const barData = Object.keys(monthlyTotals).map((m) => ({
    month: m,
    amount: monthlyTotals[m],
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      {/* Pie Chart */}
      <div className="bg-white dark:bg-[#acb48d6e] p-4 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-2">Income vs Expense</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={pieData} outerRadius={100} dataKey="value" nameKey="name">
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="bg-white dark:bg-[#acb48d6e] p-4 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-2">Monthly Totals</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Bar dataKey="amount" fill="#60a5fa" />
            <Tooltip />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
