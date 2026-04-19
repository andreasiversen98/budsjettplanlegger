function updateAmount(index, value) {
  model.entries[index].amount = Number(value);

  calculateTotals();
  updateView();
}

function addEntry(type) {
  const state = model.viewState;

  if (type === "income") {
    if (!state.incomeDescription || !state.incomeAmount) return;

    model.entries.push({
      name: state.incomeDescription,
      type: "Inntekt",
      amount: Number(state.incomeAmount) || 0,
    });
    state.incomeDescription = "";
    state.incomeAmount = "";
  } else if (type === "expense") {
    if (!state.expenseCategory || !state.expenseAmount) return;

    model.entries.push({
      name: state.expenseCategory,
      type: "Utgift",
      amount: Number(state.expenseAmount) || 0,
    });
    state.expenseCategory = "";
    state.expenseAmount = "";
  }

  calculateTotals();
  updateView();
}

function calculateTotals() {
  let income = 0;
  let expense = 0;

  for (let i = 0; i < model.entries.length; i++) {
    let item = model.entries[i];
    if (item.type === "Inntekt") {
      income += item.amount;
    } else {
      expense += item.amount;
    }
  }

  model.viewState.totalIncome = income;
  model.viewState.totalExpense = expense;
  model.viewState.balance = income - expense;
}
