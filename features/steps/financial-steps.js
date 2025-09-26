const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const { financialSummary } = require('../../src/financialSummary');

let txs = [];
let resumen;

Given('tengo transacciones:', function (dataTable) {
  txs = dataTable.hashes().map((row, idx) => ({
    id: idx+1,
    description: row.description,
    amount: parseFloat(row.amount),
    type: row.type
  }));
});

When('genero el resumen con umbral {int}', function (umbral) {
  resumen = financialSummary(txs, umbral);
});

Then('el balance debe ser {int}', exp => expect(resumen.balance).to.equal(exp));
Then('el total debe ser {int}', exp => expect(resumen.totalTransactions).to.equal(exp));
Then('el promedio de ingresos debe ser {int}', exp => expect(resumen.avgIncome).to.equal(exp));
Then('el promedio de gastos debe ser {int}', exp => expect(resumen.avgExpense).to.equal(exp));
Then('hay {int} transacciones grandes', exp => expect(resumen.largeTransactions.length).to.equal(exp));
