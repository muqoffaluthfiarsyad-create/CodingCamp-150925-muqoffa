document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("todo-form");
    const input = document.getElementById("todo-input");
    const dateInput = document.getElementById("todo-date");
    const todoList = document.getElementById("todo-list");
    const filterDate = document.getElementById("filter-date");
    const clearFilterBtn = document.getElementById("clear-filter");

    let todos = [];

    // Add Task
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const task = input.value.trim();
        const date = dateInput.value;

        if (!task || !date) {
            alert("Please fill in both fields!");
            return;
        }

        const newTodo = { id: Date.now(), task, date };
        todos.push(newTodo);

        input.value = "";
        dateInput.value = "";

        renderTodos();
    });

    // Render To-Do List
    function renderTodos(filter = null) {
        todoList.innerHTML = "";

        const filteredTodos = filter
            ? todos.filter(todo => todo.date === filter)
            : todos;

        if (filteredTodos.length === 0) {
            todoList.innerHTML = "<li>No tasks found</li>";
            return;
        }

        filteredTodos.forEach(todo => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${todo.task} <span class="date">(${todo.date})</span></span>
                <button onclick="deleteTodo(${todo.id})">Delete</button>
            `;
            todoList.appendChild(li);
        });
    }

    // Delete Task
    window.deleteTodo = (id) => {
        todos = todos.filter(todo => todo.id !== id);
        renderTodos(filterDate.value || null);
    };

    // Filter by Date
    filterDate.addEventListener("change", () => {
        renderTodos(filterDate.value);
    });

    // Clear Filter
    clearFilterBtn.addEventListener("click", () => {
        filterDate.value = "";
        renderTodos();
    });

    renderTodos();
});
