// DOM Elements Selection
const budgetInput = document.getElementById("budget-input");
const setBudgetBtn = document.getElementById("set-budget-btn");

const expenseTitleInput = document.getElementById("expense-title");
const expenseCostInput = document.getElementById("expense-cost");
const checkAmountBtn = document.getElementById("check-amount-btn");

const totalBudgetVal = document.getElementById("total-budget-val");
const totalExpensesVal = document.getElementById("total-expenses-val");
const balanceVal = document.getElementById("balance-val");

// Static Rows from HTML
const netRechargeRow = document.getElementById("row-net-recharge");
const samosaRow = document.getElementById("row-samosa");

const netRechargeCostSpan = netRechargeRow.querySelector(".item-cost");
const samosaCostSpan = samosaRow.querySelector(".item-cost");

// App State Variables
let totalBudget = 0;
let totalExpenses = 0;
let netRechargeTotal = 0;
let samosaTotal = 0;
let expenseCount = 0; 

//  UPDATE DISPLAY FUNCTION
function updateDisplay() {
    let currentBalance = totalBudget - totalExpenses;
    
    totalBudgetVal.innerText = totalBudget;
    totalExpensesVal.innerText = totalExpenses;
    balanceVal.innerText = currentBalance;
    
    netRechargeCostSpan.innerText = netRechargeTotal;
    samosaCostSpan.innerText = samosaTotal;
}

// SET BUDGET ACTION
setBudgetBtn.addEventListener("click", () => {
    const budgetAmt = parseFloat(budgetInput.value);
    
    if (isNaN(budgetAmt) || budgetAmt <= 0) {
        return;
    }
    
    totalBudget = budgetAmt;
    budgetInput.value = "";
    updateDisplay();
});

// ADD 
checkAmountBtn.addEventListener("click", () => {
    const costAmt = parseFloat(expenseCostInput.value);
    
    if (isNaN(costAmt) || costAmt <= 0) {
        return;
    }

    expenseCount++; 

    // Odd turns -> Net Recharge | Even turns -> Samosa
    if (expenseCount % 2 !== 0) {
        netRechargeTotal += costAmt;
    } else {
        samosaTotal += costAmt;
    }

    totalExpenses += costAmt;
    
    expenseTitleInput.value = "";
    expenseCostInput.value = "";
    
    updateDisplay();
});

// ROW CONTROLS

// 1. Net Recharge Controls
netRechargeRow.querySelector(".delete-trigger").addEventListener("click", () => {
    totalExpenses -= netRechargeTotal;
    netRechargeTotal = 0;
    updateDisplay();
});

netRechargeRow.querySelector(".edit-trigger").addEventListener("click", () => {
    const newAmt = prompt("Enter new amount for Net Recharge:", netRechargeTotal);
    if (newAmt !== null && !isNaN(parseFloat(newAmt))) {
        const diff = parseFloat(newAmt) - netRechargeTotal;
        netRechargeTotal = parseFloat(newAmt);
        totalExpenses += diff;
        updateDisplay();
    }
});

// 2. Samosa Controls
samosaRow.querySelector(".delete-trigger").addEventListener("click", () => {
    totalExpenses -= samosaTotal;
    samosaTotal = 0;
    updateDisplay();
});

samosaRow.querySelector(".edit-trigger").addEventListener("click", () => {
    const newAmt = prompt("Enter new amount for Samosa:", samosaTotal);
    if (newAmt !== null && !isNaN(parseFloat(newAmt))) {
        const diff = parseFloat(newAmt) - samosaTotal;
        samosaTotal = parseFloat(newAmt);
        totalExpenses += diff;
        updateDisplay();
    }
});