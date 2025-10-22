document.getElementById('add-todo').addEventListener('click', function() {
    const todoInput = document.getElementById('todoInput').value;
    const dateInput = document.getElementById('dueDateInput').value;

    if (todoInput === '' || dateInput === '') {
        alert('Please fill out both fields!');
        return;
    }

    const todoList = document.getElementById('todoList');
    const newRow = todoList.insertRow();
    newRow.innerHTML = `
        <td>${todoInput}</td>
        <td>${dateInput}</td>
        <td>Pending</td>
        <td><button onclick="deleteTask(this)">Delete</button></td>
    `;



    document.getElementById('todoInput').value = '';
    document.getElementById('dueDateInput').value = '';
});

function deleteTask(button) {
    const row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);
}

document.getElementById('deleteAllBtn').addEventListener('click', function() {
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '<tr><td colspan="4">No task found</td></tr>';
});

document.getElementById('filterBtn').addEventListener('click', function() {
    const filterStatus = prompt("Enter status to filter (Pending/Completed):");
    const todoList = document.getElementById('todoList');
    const rows = todoList.getElementsByTagName('tr');

    for (let i = 1; i < rows.length; i++) { // Start from 1 to skip header
        const statusCell = rows[i].cells[2].innerText;
        if (filterStatus && statusCell !== filterStatus) {
            rows[i].style.display = 'none'; // Hide the row
        } else {
            rows[i].style.display = ''; // Show the row
        }
    }
});
