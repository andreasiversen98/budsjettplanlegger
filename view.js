updateView();

function updateView() {
  app.innerHTML = /*HTML*/ `
    <h2>Enkel Budsjettplanlegger</h2>
    
    <table>
        <thead>
            <tr>
                <th>Beskrivelse</th>
                <th>Type</th>
                <th>Beløp (NOK)</th>
            </tr>
        </thead>
        
        <tbody>
            ${createTableRows("Inntekt")}
            ${createTableRows("Utgift")}
        </tbody>

        <tfoot>
            <tr>
                <td>Total inntekt:</td>
                <td></td>
                <td>${model.viewState.totalIncome}</td>
            </tr>
            <tr>
                <td>Total utgifter:</td>
                <td></td>
                <td>${model.viewState.totalExpense}</td>
            </tr>
            <tr>
                <td><strong>Saldo:</strong></td>
                <td></td>
                <td><strong>${model.viewState.balance}</strong></td>
            </tr>
        </tfoot>
    </table>

    <h3>Legg til inntekt</h3>
    
    <input 
        placeholder="Beskrivelse"
        value="${model.viewState.incomeDescription}"
        oninput="model.viewState.incomeDescription = this.value"
    >
    <input 
        type="number" placeholder="Beløp"
        value="${model.viewState.incomeAmount}"
        oninput="model.viewState.incomeAmount = this.value"
    >
    <button onclick="addEntry('income')">Legg til</button>

    <h3>Legg til utgift</h3>
    
    <input 
        placeholder="Beskrivelse" 
        value="${model.viewState.expenseCategory}"
        oninput="model.viewState.expenseCategory = this.value"
    >
    <input 
        type="number" placeholder="Beløp"
        value="${model.viewState.expenseAmount}"
        oninput="model.viewState.expenseAmount = this.value"
    >
    <button onclick="addEntry('expense')">Legg til</button>
  `;
}

function createTableRows(type) {
  let html = "";
  for (let i = 0; i < model.entries.length; i++) {
    let item = model.entries[i];

    if (item.type === type) {
      let displayAmount = item.amount === 0 ? "" : item.amount;

      html += /*HTML*/ `
        <tr>
            <td>${item.name}</td>
            <td>${item.type}</td>
            <td>
                <input type="number" 
                value="${displayAmount}" 
                onchange="updateAmount(${i}, this.value)">
            </td>
         </tr>
        `;
    }
  }

  return html;
}
