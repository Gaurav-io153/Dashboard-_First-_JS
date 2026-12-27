const editingTransaction = JSON.parse(
    localStorage.getItem("editingTransaction")
);

if (editingTransaction) {
    document.querySelector("#inputTransactionName").value = editingTransaction.name;
    document.querySelector("#inputAmount").value = editingTransaction.amount;
    document.querySelector("#categoryRecomtation").value = editingTransaction.category;
    document.querySelector("#TypeTransaction").value = editingTransaction.type;
    document.querySelector("#inputDate").value = editingTransaction.date;
}
const subimtTransaction =document.querySelector("#addTransactionFrom");
subimtTransaction.addEventListener("submit", function(event) {
    event.preventDefault();
    const transectionName =document.querySelector("#inputTransactionName");
    const inputAmount = document.querySelector('#inputAmount');
    const category =document.querySelector("#categoryRecomtation");
    const type =document.querySelector("#TypeTransaction");  
    const date =document.querySelector("#inputDate"); // Tack input

    const newTransaction = {
        id: Date.now(),
        name: transectionName.value,
        amount: Number(inputAmount.value),
        category: category.value,
        type: type.value,
        date: date.value
    };
    if (editingTransaction) {
        newTransaction.id = editingTransaction.id;
    } else {
        newTransaction.id = Date.now();
    }
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    if (editingTransaction) {

    transactions = transactions.map(function(item) {
        if (item.id === editingTransaction.id) {
            return newTransaction;
        }
        return item;
    });
    } else {
        transactions.push(newTransaction);
    }

    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.removeItem("editingTransaction");
});
