const editBtn = document.getElementById("editBtn");
const incomeBox = document.getElementById("incomeBox");
const incomeInput = document.getElementById("incomeInput");
const incomeDisplay = document.getElementById("incomeDisplay");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseList = document.getElementById("expenseList");

const totalExpensesDisplay = document.getElementById("totalExpenses");
const remainingBalanceDisplay = document.getElementById("remainingBalance");

let totalIncome = parseFloat(localStorage.getItem("income")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function init() {
    incomeDisplay.textContent = totalIncome.toLocaleString('en-IN');
    renderExpenses();
    updateFinancials();
}

function updateFinancials() {
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const remainingBalance = totalIncome - totalExpenses;

    totalExpensesDisplay.textContent = totalExpenses.toLocaleString('en-IN');
    remainingBalanceDisplay.textContent = remainingBalance.toLocaleString('en-IN');

    const balanceCardEl = remainingBalanceDisplay.parentElement;
    if (remainingBalance < 0) {
        balanceCardEl.className = "negative";
    } else {
        balanceCardEl.className = "positive";
    }
}

editBtn.addEventListener("click", () => {
    incomeBox.classList.remove("hidden");
    incomeInput.value = totalIncome || "";
    incomeInput.focus();
});

saveBtn.addEventListener("click", () => {
    const value = incomeInput.value;
    if (value === "" || parseFloat(value) < 0) return;

    totalIncome = parseFloat(value);
    incomeDisplay.textContent = totalIncome.toLocaleString('en-IN');
    localStorage.setItem("income", totalIncome);

    closeIncomeBox();
    updateFinancials();
});

cancelBtn.addEventListener("click", closeIncomeBox);

function closeIncomeBox() {
    incomeBox.classList.add("hidden");
    incomeInput.value = "";
}



expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value);

    if (name === "" || isNaN(amount) || amount <= 0) return;

    const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    expenses.push(newExpense);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();
    updateFinancials();

    expenseForm.reset();
});

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
    updateFinancials();
}

function renderExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML = `<li class="expense-item" style="color: #999; justify-content: center;">No expenses recorded.</li>`;
        return;
    }

    expenses.forEach(expense => { 
        const li = document.createElement("li");
      
        li.className = "expense-item";

        li.innerHTML = `
            <div class="expense-info">
                <span class="name">${expense.name}</span>
                <span class="amount">₹${expense.amount.toLocaleString('en-IN')}</span>
            </div>
            <button class="btn btn-delete" onclick="deleteExpense(${expense.id})">Delete</button>
        `;
        expenseList.appendChild(li);
    });

    console.log(document.querySelectorAll("#expenseList"),document.querySelector("#expenseList").children)
for(let i=0;i<expenseList.children.length;i++){
 expenseList.children[i].style.backgroundColor= (i%2==0)?"#625c56":"#eae317";
}


const child1=expenseList.children[1];

const child2=child1.nextElementSibling;
const child0=child1.previousElementSibling;

child2.style.backgroundColor="green";
child0.style.backgroundColor="darkRed";

}

init();


