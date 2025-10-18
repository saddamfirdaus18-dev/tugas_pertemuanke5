let todos = [];
let editingId = null;

function renderTodos() {
    const todoList = document.getElementById('todoList');
    const emptyState = document.getElementById('emptyState');

    if (todos.length === 0) {
        todoList.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    todoList.style.display = 'block';
    emptyState.style.display = 'none';

    todoList.innerHTML = '';

    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        if (editingId === todo.id) {
            li.innerHTML = `
                <input type="text" class="edit-input" value="${todo.text}" id="editInput-${todo.id}">
                <div class="btn-group">
                    <button class="save-btn" onclick="saveTodo(${todo.id})">Simpan</button>
                    <button class="cancel-btn" onclick="cancelEdit()">Batal</button>
                </div>
            `;
            setTimeout(() => {
                const input = document.getElementById(`editInput-${todo.id}`);
                input.focus();
                input.select();
            }, 0);
        } else {
            li.innerHTML = `
                <span class="todo-text" onclick="toggleComplete(${todo.id})">${todo.text}</span>
                <div class="btn-group">
                    <button class="edit-btn" onclick="startEdit(${todo.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteTodo(${todo.id})">Hapus</button>
                </div>
            `;
        }

        todoList.appendChild(li);
    });
}

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();

    if (text === '') {
        alert('Mohon masukkan tugas!');
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    input.value = '';
    renderTodos();
}

function toggleComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

function startEdit(id) {
    editingId = id;
    renderTodos();
}

function saveTodo(id) {
    const input = document.getElementById(`editInput-${id}`);
    const newText = input.value.trim();

    if (newText === '') {
        alert('Tugas tidak boleh kosong!');
        return;
    }

    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.text = newText;
    }

    editingId = null;
    renderTodos();
}

function cancelEdit() {
    editingId = null;
    renderTodos();
}

function deleteTodo(id) {
    if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
        todos = todos.filter(t => t.id !== id);
        renderTodos();
    }
}

document.getElementById('addBtn').addEventListener('click', addTodo);
document.getElementById('todoInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

renderTodos();