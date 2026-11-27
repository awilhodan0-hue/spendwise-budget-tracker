
let transactions = [];

const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const transactionList = document.getElementById("transactionList");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    updateDashboard();

    form.reset();
});

function updateDashboard() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    const balance = income - expenses;

    document.getElementById("income").textContent =
        "KSh " + income.toLocaleString();

    document.getElementById("expenses").textContent =
        "KSh " + expenses.toLocaleString();

    document.getElementById("balance").textContent =
        "KSh " + balance.toLocaleString();

    displayTransactions();
}

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.textContent = "No transactions yet.";
        return;
    }

    transactions.forEach(function(transaction) {
        const item = document.createElement("li");

        item.textContent =
            transaction.description + " - KSh " +
            transaction.amount.toLocaleString() +
            " (" + transaction.type + ")";

        transactionList.appendChild(item);
    });
}
