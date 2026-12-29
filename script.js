const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const emptyMessage = document.querySelector("#empty-message");

function updateEmptyMessage() {
    emptyMessage.hidden = todoList.children.length > 0;
}

function addTodo(text) {
    const todoItem = document.createElement("li");
    todoItem.className = "todo-item";

    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = text;

    const completeButton = document.createElement("button");
    completeButton.className = "complete-button";
    completeButton.type = "button";
    completeButton.textContent = "Selesai";
    completeButton.setAttribute("aria-label", `Tandai "${text}" selesai`);
    completeButton.addEventListener("click", function () {
        const isCompleted = todoItem.classList.toggle("completed");
        completeButton.textContent = isCompleted ? "Batalkan" : "Selesai";
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Hapus";
    deleteButton.setAttribute("aria-label", `Hapus tugas "${text}"`);
    deleteButton.addEventListener("click", function () {
        todoItem.remove();
        updateEmptyMessage();
    });

    todoItem.append(todoText, completeButton, deleteButton);
    todoList.append(todoItem);
    updateEmptyMessage();
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const todoText = todoInput.value.trim();
    if (todoText === "") {
        return;
    }

    addTodo(todoText);
    todoInput.value = "";
    todoInput.focus();
});

updateEmptyMessage();
