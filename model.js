const app = document.getElementById("app");

const model = {
  viewState: {
    incomeDescription: "",
    incomeAmount: "",
    expenseCategory: "",
    expenseAmount: "",
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  },

  entries: [
    { name: "Lønn", type: "Inntekt", amount: 0 },
    { name: "Leie", type: "Utgift", amount: 0 },
    { name: "Mat", type: "Utgift", amount: 0 },
    { name: "Strøm", type: "Utgift", amount: 0 },
  ],
};
