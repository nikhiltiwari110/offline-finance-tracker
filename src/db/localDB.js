// src/db/localDB.js
const STORAGE_KEY = "finance_transactions_v1";

export function getTransactions() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveTransactions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// Add a new transaction (returns the updated list)
export function addTransaction(tx) {
  const all = getTransactions();
  all.unshift(tx); // newest first
  saveTransactions(all);
  return all;
}

// Update an existing transaction (returns the updated list)
export function updateTransaction(updatedTx) {
  const all = getTransactions();
  const newList = all.map((t) => (t.id === updatedTx.id ? updatedTx : t));
  saveTransactions(newList);
  return newList;
}

// Delete a transaction by id (returns the updated list)
export function deleteTransaction(id) {
  const all = getTransactions();
  const newList = all.filter((t) => t.id !== id);
  saveTransactions(newList);
  return newList;
}
