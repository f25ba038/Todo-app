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
const searchInput = document.getElementById('search-input');

let keyword = '';

searchInput.addEventListener('input', () => {
  keyword = searchInput.value.trim();
  render();
});

// 今日の日付を YYYY-MM-DD の文字列で返す（時刻の影響を避けるため）
function getToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// 期限日が今日より前で、未完了なら期限切れ
function isOverdue(task) {
  return !task.done && Boolean(task.dueDate) && task.dueDate < getToday();
}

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

  const visibleTasks = tasks.filter((task) => task.title.includes(keyword));

  visibleTasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');
    if (isOverdue(task)) li.classList.add('overdue');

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

    const editButton = document.createElement('button');
    editButton.className = 'edit-button';
    editButton.textContent = '編集';
    editButton.addEventListener('click', () => {
      while (true) {
        const editTitle = prompt('新しいタスク名を入力してください', task.title);

        // キャンセルされた場合は何もしない
        if (editTitle === null) return;

        // 空文字は無効
        if (editTitle.trim() === '') {
          alert('空文字は無効です。新しいタスク名を入力してください');
          continue;
        }

        task.title = editTitle.trim();
        render();
        return;
      }
    });

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(checkbox, span, editButton, deleteButton);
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
