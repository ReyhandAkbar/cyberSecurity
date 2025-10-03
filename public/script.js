// koneksi dengan server 
const API_URL = 'http://localhost:3000/api/todos';

const todoList = document.getElementById('todoList');
const newTodoInput = document.getElementById('newTodoInput');
const addTodoBtn = document.getElementById('addTodoBtn');

// Fungsi untuk menampilkan todos
async function fetchTodos() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`error status: ${response.status}`);
    }

    const todos = await response.json();
    renderTodos(todos);
  } catch (error) {
    console.error('error fetching todos', error);
    todoList.innerHTML =
      '<li class="list-group-item text-danger">Komunikasi Error / Error Loading Data</li>';
  }
}

// Render todos ke dalam HTML
function renderTodos(todos) {
  todoList.innerHTML = ''; // kosongkan list dulu

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = `list-group-item d-flex justify-content-between align-items-center ${todo.completed ? 'list-group-item-success' : ''
      }`;

    // teks todo
    const span = document.createElement('span');
    span.textContent = todo.deskripsi;
    span.style.cursor = "pointer";

    // toggle ketika teks diklik
    span.addEventListener('click', () => toggleTodo(todo.id));

    // tombol hapus
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// Tambah todo baru
addTodoBtn.addEventListener('click', async () => {
  const deskripsi = newTodoInput.value.trim();
  if (!deskripsi) return;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deskripsi })
    });

    if (!response.ok) throw new Error('Gagal menambahkan todo');

    newTodoInput.value = '';
    fetchTodos(); // refresh list
  } catch (error) {
    console.error(error);
  }
});

// Toggle todo (ubah completed)
async function toggleTodo(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT'
    });

    if (!response.ok) throw new Error('Gagal toggle todo');

    fetchTodos();
  } catch (error) {
    console.error(error);
  }
}

// Hapus todo
async function deleteTodo(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok && response.status !== 204) {
      throw new Error('Gagal hapus todo');
    }

    fetchTodos();
  } catch (error) {
    console.error(error);
  }
}

// Load data pertama kali
document.addEventListener('DOMContentLoaded', fetchTodos);
