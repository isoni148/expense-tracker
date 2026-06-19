let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense()
{
let expenseName =
document.getElementById("expenseName").value;

let amount =
document.getElementById("amount").value;

if(expenseName === "" || amount === "")
{
    alert("Please fill all fields");
    return;
}

let expense =
{
    name: expenseName,
    amount: amount
};

expenses.push(expense);
localStorage.setItem(
    "expenses",
    JSON.stringify(expenses)
);

displayExpenses();
calculateTotal();

document.getElementById("expenseName").value = "";
document.getElementById("amount").value = "";

}

function displayExpenses()
{
let table =
document.getElementById("expenseTable");
table.innerHTML = "";

expenses.forEach((expense, index) =>
{
    table.innerHTML += `
    <tr>
        <td>${expense.name}</td>
        <td>${expense.amount}</td>
        <td>
            <button onclick="deleteExpense(${index})">
                Delete
            </button>
        </td>
    </tr>
    `;
});

}
function calculateTotal()
{
let total = 0;
expenses.forEach((expense) =>
{
    total += Number(expense.amount);
});

document.getElementById("totalExpense").innerText =
"Total Expense: " + total;

}


function deleteExpense(index)
{
expenses.splice(index, 1);
localStorage.setItem(
    "expenses",
    JSON.stringify(expenses)
);
displayExpenses();
}

displayExpenses();
calculateTotal();
