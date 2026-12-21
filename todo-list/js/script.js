// ===== Données et éléments du DOM =====
const STORAGE_KEY = "todo-list-tasks";

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const formError = document.getElementById("form-error");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");
const remainingCount = document.getElementById("remaining-count");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = loadTasks();
let currentFilter = "all";

// ===== Sauvegarde dans localStorage =====
function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ===== Affichage =====
function getVisibleTasks() {
    if (currentFilter === "active") {
        return tasks.filter(function (task) { return !task.completed; });
    }
    if (currentFilter === "completed") {
        return tasks.filter(function (task) { return task.completed; });
    }
    return tasks;
}

// Crée l'élément <li> d'une tâche
function createTaskElement(task) {
    const item = document.createElement("li");
    item.className = "todo-item" + (task.completed ? " completed" : "");
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "toggle";
    checkbox.setAttribute("aria-label", "Marquer « " + task.text + " » comme terminée");

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = task.text; // textContent évite l'injection HTML

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "icon-btn edit";
    editBtn.textContent = "✏️";
    editBtn.setAttribute("aria-label", "Modifier la tâche");

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "icon-btn delete";
    deleteBtn.textContent = "🗑️";
    deleteBtn.setAttribute("aria-label", "Supprimer la tâche");

    item.append(checkbox, text, editBtn, deleteBtn);
    return item;
}

function render() {
    todoList.innerHTML = "";
    const visibleTasks = getVisibleTasks();
    visibleTasks.forEach(function (task) {
        todoList.appendChild(createTaskElement(task));
    });

    emptyMessage.classList.toggle("hidden", visibleTasks.length > 0);

    const remaining = tasks.filter(function (task) { return !task.completed; }).length;
    remainingCount.textContent = remaining + (remaining > 1 ? " tâches restantes" : " tâche restante");
}

// ===== Ajout d'une tâche (bouton ou touche Entrée) =====
todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = todoInput.value.trim();

    if (text === "") {
        formError.textContent = "La tâche ne peut pas être vide.";
        todoInput.focus();
        return;
    }

    formError.textContent = "";
    tasks.push({ id: Date.now().toString(), text: text, completed: false });
    saveTasks();
    todoInput.value = "";
    render();
});

// ===== Actions sur une tâche (délégation d'événements) =====
function findTask(id) {
    return tasks.find(function (task) { return task.id === id; });
}

todoList.addEventListener("change", function (event) {
    if (!event.target.classList.contains("toggle")) {
        return;
    }
    const task = findTask(event.target.closest(".todo-item").dataset.id);
    task.completed = event.target.checked;
    saveTasks();
    render();
});

todoList.addEventListener("click", function (event) {
    const item = event.target.closest(".todo-item");
    if (!item) {
        return;
    }
    const id = item.dataset.id;

    if (event.target.classList.contains("delete")) {
        tasks = tasks.filter(function (task) { return task.id !== id; });
        saveTasks();
        render();
    } else if (event.target.classList.contains("edit")) {
        startEditing(item, findTask(id));
    }
});

// Double-clic sur le texte = modification
todoList.addEventListener("dblclick", function (event) {
    if (event.target.classList.contains("todo-text")) {
        const item = event.target.closest(".todo-item");
        startEditing(item, findTask(item.dataset.id));
    }
});

// ===== Modification d'une tâche (bonus) =====
function startEditing(item, task) {
    const textSpan = item.querySelector(".todo-text");
    if (!textSpan) {
        return; // déjà en cours de modification
    }
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = task.text;
    editInput.maxLength = 120;
    editInput.setAttribute("aria-label", "Modifier le texte de la tâche");
    textSpan.replaceWith(editInput);
    editInput.focus();

    let finished = false;

    function finishEditing(shouldSave) {
        if (finished) {
            return;
        }
        finished = true;
        const newText = editInput.value.trim();
        // Une modification vide est refusée : on garde l'ancien texte
        if (shouldSave && newText !== "") {
            task.text = newText;
            saveTasks();
        }
        render();
    }

    editInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            finishEditing(true);
        } else if (event.key === "Escape") {
            finishEditing(false);
        }
    });
    editInput.addEventListener("blur", function () {
        finishEditing(true);
    });
}

// ===== Filtres (bonus) =====
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        filterButtons.forEach(function (btn) {
            btn.classList.toggle("active", btn === button);
        });
        render();
    });
});

clearCompletedBtn.addEventListener("click", function () {
    tasks = tasks.filter(function (task) { return !task.completed; });
    saveTasks();
    render();
});

render();
