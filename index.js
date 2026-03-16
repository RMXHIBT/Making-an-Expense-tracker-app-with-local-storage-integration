const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');

// Load expenses from localStorage and render them
function loadExpenses() {
    const expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    expenses.forEach(expense => {
        addExpenseToDOM(expense);
    });
}

// Save current expenses array to localStorage
function saveExpenses(expenses) {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Get all current expenses from localStorage
function getExpenses() {
    return JSON.parse(localStorage.getItem('expenses')) || [];
}

// Render a single expense item into the list
function addExpenseToDOM(expense) {
    const li = document.createElement('li');
    li.setAttribute('data-id', expense.id);
    li.textContent = `${expense.amount} - ${expense.category} - ${expense.description} `;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete Expense';
    deleteBtn.addEventListener('click', () => deleteExpense(expense.id, li));

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit Expense';
    editBtn.addEventListener('click', () => editExpense(expense.id, li));

    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    expenseList.appendChild(li);
}

// Delete an expense by id
function deleteExpense(id, li) {
    let expenses = getExpenses();
    expenses = expenses.filter(e => e.id !== id);
    saveExpenses(expenses);
    li.remove();
}

// Edit an expense: populate the form and remove the old entry
function editExpense(id, li) {
    let expenses = getExpenses();
    const expense = expenses.find(e => e.id === id);
    if (!expense) return;

    document.getElementById('amount').value = expense.amount;
    document.getElementById('description').value = expense.description;
    document.getElementById('category').value = expense.category;

    // Remove old expense
    deleteExpense(id, li);
}

// Handle form submission — add new expense
expenseForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const amount = document.getElementById('amount').value.trim();
    const description = document.getElementById('description').value.trim();
    const category = document.getElementById('category').value;

    if (!amount || !description || !category) return;

    const expense = {
        id: Date.now(),
        amount: Number(amount),
        description,
        category
    };

    const expenses = getExpenses();
    expenses.push(expense);
    saveExpenses(expenses);
    addExpenseToDOM(expense);

    expenseForm.reset();
});

// Initialize on page load
loadExpenses();
