// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

let tasks = loadTasks();
let nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
let filter = 'all'; // 'all'（すべて） / 'active'（未完了） / 'done'（完了済み）

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('.filter-button');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    render();
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.push({ id: nextId, title: title, done: false });
  nextId += 1;
  input.value = '';
  render();
});

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch {
    return [];
  }
}

function render() {
  list.innerHTML = '';

  // 選ばれているフィルタのボタンにだけ active クラスを付ける
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === filter);
  });

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });

  visibleTasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      render();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.title;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(checkbox, span, deleteButton);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;

  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch {
    // 保存できない場合も、開いている間はタスクを操作できます。
  }
}

render();
