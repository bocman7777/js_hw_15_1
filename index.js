const form = document.querySelector('.js--form');
const input = document.querySelector('.js--form__input');
const todosWrapper = document.querySelector('.js--todos-wrapper');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Рендер списку
function renderTodos() {
    todosWrapper.innerHTML = todos.map((todo, index) => `
        <li class="todo-item ${todo.completed ? 'todo-item--checked' : ''}" data-index="${index}">
            <input type="checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-item__description">${todo.text}</span>
            <button class="todo-item__delete">Видалити</button>
        </li>
    `).join('');
}

// Збереження в localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Обробник подій на списку (делегування)
todosWrapper.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    const index = li.dataset.index;

    // Клік по кнопці "Видалити"
    if (e.target.classList.contains('todo-item__delete')) {
        todos.splice(index, 1);
    }

    // Клік по чекбоксу
    if (e.target.type === 'checkbox') {
        todos[index].completed = e.target.checked;
    }

    saveTodos();
    renderTodos();
});

// Додавання нового завдання
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
        todos.push({ text: text, completed: false });
        saveTodos();
        renderTodos();
        input.value = '';
    }
});

// Перший рендер
renderTodos();