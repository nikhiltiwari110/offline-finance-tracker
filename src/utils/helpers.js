export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);
}

export function exportCSV(transactions) {
  const header = "id,amount,category,date,note\n";

  const rows = transactions
    .map((t) => {
      return `${t.id},${t.amount},${t.category},${t.date},${t.note || ""}`;
    })
    .join("\n");

  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
}
