import { Transaction } from "@prisma/client";
import { formatDate, parseDate } from "./date";

/**
 * Calculate total income from transactions
 */
export function totalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + Number(t.amount), 0);
}

/**
 * Calculate total expense from transactions
 */
export function totalExpense(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + Number(t.amount), 0);
}

/**
 * Calculate balance (totalIncome - totalExpense)
 */
export function balance(transactions: Transaction[]): number {
  return totalIncome(transactions) - totalExpense(transactions);
}

/**
 * Group expenses by category
 * Returns array of { category: string, amount: number }
 */
export function expensesByCategory(
  transactions: Transaction[],
): Array<{ category: string; amount: number }> {
  const expenseMap = new Map<string, number>();

  transactions
    .filter((t) => t.type === "EXPENSE")
    .forEach((t) => {
      const current = expenseMap.get(t.categoryId) ?? 0;
      expenseMap.set(t.categoryId, current + Number(t.amount));
    });

  // Convert to array of objects
  // Note: We don't have category name here; in practice, we would join with category table.
  // For now, we return categoryId as category. In service layer, we can join.
  return Array.from(expenseMap.entries()).map(([categoryId, amount]) => ({
    category: categoryId,
    amount,
  }));
}

/**
 * Group income by category
 */
export function incomeByCategory(
  transactions: Transaction[],
): Array<{ category: string; amount: number }> {
  const incomeMap = new Map<string, number>();

  transactions
    .filter((t) => t.type === "INCOME")
    .forEach((t) => {
      const current = incomeMap.get(t.categoryId) ?? 0;
      incomeMap.set(t.categoryId, current + Number(t.amount));
    });

  return Array.from(incomeMap.entries()).map(([categoryId, amount]) => ({
    category: categoryId,
    amount,
  }));
}

/**
 * Calculate balance over time (daily balance)
 * Returns array of { date: string (dd/MM/yyyy), balance: number }
 * Assumes transactions are sorted by date ascending.
 */
export function balanceOverTime(
  transactions: Transaction[],
): Array<{ date: string; balance: number }> {
  // Sort transactions by date ascending
  const sortedTxns = [...transactions].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  );

  const balanceMap = new Map<string, number>();
  let runningBalance = 0;

  sortedTxns.forEach((txn) => {
    const dateStr = formatDate(txn.date); // dd/MM/yyyy
    const amount = Number(txn.amount);
    if (txn.type === "INCOME") {
      runningBalance += amount;
    } else {
      runningBalance -= amount;
    }
    balanceMap.set(dateStr, runningBalance);
  });

  // Convert to array sorted by date
  const result: Array<{ date: string; balance: number }> = [];
  balanceMap.forEach((balance, date) => {
    result.push({ date, balance });
  });

  // Sort by date (ascending)
  result.sort((a, b) => {
    const dateA = parseDate(a.date);
    const dateB = parseDate(b.date);
    return dateA.getTime() - dateB.getTime();
  });

  return result;
}

/**
 * Helper to format currency in Brazilian Real (R$ 1.500,00)
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
