////AI code
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
const transactionRow = document.querySelector("#transactionTableBody");

function renderDashboard() {
    // Clear old rows before displaying saved data
    transactionRow.innerHTML = "";

    for (let transaction of transactions) {
        const tr = document.createElement("tr");

        const tdID = document.createElement("td");
        const tdDate = document.createElement("td");
        const tdAmount = document.createElement("td");
        const tdName = document.createElement("td");
        const tdType = document.createElement("td");
        const tdCategory = document.createElement("td");
        const TransactionTdAction = document.createElement("td");

        // const deleteButton = document.createElement("button");

        //  deleteButton.textContent = "Delete";

        // // // Delete this transaction when clicked
        // // deleteButton.addEventListener("click", function() {
        // //     transactions = transactions.filter(function(item) {
        // //         return item.id !== transaction.id;
        // //     });
        // //     localStorage.setItem("transactions", JSON.stringify(transactions));
        // //     renderDashboard(); // Refresh table and cards
        // // });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.style.width ="45px";
        editButton.style.height = "35px";

        editButton.addEventListener("click", function() {
            const selectedTransaction = transactions.find(function(item) {
                return item.id === transaction.id;
            });

            localStorage.setItem(
                "editingTransaction",
                JSON.stringify(selectedTransaction)
            );

            window.location.href = "addTransaction.html";
        });

        tdID.textContent = transaction.id;
        tdDate.textContent = transaction.date;
        tdAmount.textContent = transaction.amount;
        tdName.textContent = transaction.name;
        tdType.textContent = transaction.type;
        tdCategory.textContent = transaction.category;

        TransactionTdAction.appendChild(editButton);

        tr.appendChild(tdID);
        tr.appendChild(tdDate);
        tr.appendChild(tdAmount);
        tr.appendChild(tdName);
        tr.appendChild(tdType);
        tr.appendChild(tdCategory);
        tr.appendChild(TransactionTdAction);

        transactionRow.appendChild(tr);
    }

    // Calculate income, expense, and balance
    let totalIncome = 0;
    let totalExpense = 0;

    for (let transaction of transactions) {
        if (transaction.type === "income") {
            totalIncome += Number(transaction.amount);
        } else if (transaction.type === "expense") {
            totalExpense += Number(transaction.amount);
        }
    }

    const balance = totalIncome - totalExpense;

    // Update cards
    document.querySelector(".main_top_contaner_CardsContaner_balanceCard_amount").textContent = balance;
    document.querySelector(".main_top_contaner_CardsContaner_IncomeCard_amount").textContent = totalIncome;
    document.querySelector(".main_top_contaner_CardsContaner_ExpenseCard_amount").textContent = totalExpense;
}

// Run once when the page loads
renderDashboard();
