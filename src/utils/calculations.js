export function computeSummary(transactions) {
  const income = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  return {
    income,
    expenses,
    balance: income - expenses,
    txCount: transactions.length,
    incomeCount: transactions.filter(t => t.type === "income").length,
    expenseCount: transactions.filter(t => t.type === "expense").length,
    savingsRate: income > 0 ? Math.round(((income - expenses) / income) * 100) : 0,
  };
}

export function buildMonthlyData(transactions) {
  const map = {};
  transactions.forEach(t => {
    const key = t.date.slice(0, 7); // YYYY-MM
    if (!map[key]) map[key] = { month: formatMonth(key), income: 0, expenses: 0 };
    if (t.type === "income") map[key].income += t.amount;
    else map[key].expenses += t.amount;
  });
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b)).map(([, v]) => v);
}

export function buildCategoryData(transactions) {
  const expenses = transactions.filter(t => t.type === "expense");
  const total = expenses.reduce((s, t) => s + t.amount, 0);
  const map = {};
  expenses.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value, percent: total > 0 ? Math.round((value / total) * 100) : 0 }))
    .sort((a, b) => b.value - a.value);
}

export function computeInsights(transactions) {
  const catData = buildCategoryData(transactions);
  const topCategory = catData[0] || { name: "—", amount: 0, percent: 0 };

  const monthMap = {};
  transactions.forEach(t => {
    const key = t.date.slice(0, 7);
    if (!monthMap[key]) monthMap[key] = { income: 0, expenses: 0 };
    if (t.type === "income") monthMap[key].income += t.amount;
    else monthMap[key].expenses += t.amount;
  });

  const months = Object.keys(monthMap).sort();
  const monthCount = months.length || 1;

  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const avgMonthlyIncome = Math.round(totalIncome / monthCount);
  const avgMonthlyExpense = Math.round(totalExpenses / monthCount);
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  const monthlyNet = months.map(m => ({
    month: formatMonth(m),
    net: monthMap[m].income - monthMap[m].expenses,
  }));

  const monthlyComparison = months.map(m => {
    const { income, expenses } = monthMap[m];
    return {
      month: formatMonth(m),
      income,
      expenses,
      net: income - expenses,
      savingsPct: income > 0 ? Math.round(((income - expenses) / income) * 100) : 0,
    };
  }).reverse();

  return {
    topCategory: { ...topCategory, amount: topCategory.value || 0 },
    savingsRate,
    avgMonthlyIncome,
    avgMonthlyExpense,
    monthCount,
    monthlyNet,
    monthlyComparison,
  };
}

function formatMonth(key) {
  const [year, month] = key.split("-");
  return new Date(year, month - 1, 1).toLocaleString("en-IN", { month: "short", year: "2-digit" });
}
