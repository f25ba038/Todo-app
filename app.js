
// タスクを保存する配列
let tasks = [];

// HTMLの要素を取得
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDateInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");

// タスク追加ボタンを押したとき
addButton.addEventListener("click", function () {
  const taskName = taskInput.value.trim();
  const dueDate = dueDateInput.value;

  // タスク名が空の場合
  if (taskName === "") {
    alert("タスク名を入力してください！");
    return;
  }

  // 新しいタスクを作成
  const newTask = {
    id: Date.now(),
    name: taskName,
    dueDate: dueDate
  };

  // タスクを追加
  tasks.push(newTask);

  // 入力欄を空にする
  taskInput.value = "";
  dueDateInput.value = "";

  // 一覧を更新
  displayTasks();
});

// タスク一覧を表示する関数
function displayTasks() {
  // 期限が近い順に並び替える
  const sortedTasks = [...tasks].sort(function (a, b) {

    // 期限なしは一番下にする
    if (!a.dueDate && !b.dueDate) {
      return 0;
    }

    if (!a.dueDate) {
      return 1;
    }

    if (!b.dueDate) {
      return -1;
    }

    // 日付が早い方を先にする
    return a.dueDate.localeCompare(b.dueDate);
  });

  // 一覧を空にする
  todoList.innerHTML = "";

  // タスクがない場合
  if (sortedTasks.length === 0) {
    todoList.innerHTML =
      '<li class="empty-message">タスクはありません</li>';
  }

  // タスクを1つずつ表示
  sortedTasks.forEach(function (task) {

    const li = document.createElement("li");
    li.className = "task-item";

    const info = document.createElement("div");
    info.className = "task-info";

    const name = document.createElement("div");
    name.className = "task-name";
    name.textContent = task.name;

    const date = document.createElement("div");
    date.className = "task-date";

    if (task.dueDate) {
      date.textContent = "期限：" + task.dueDate;
    } else {
      date.textContent = "期限なし";
    }

    // 編集ボタンを作成
    const editButton = document.createElement("button");
    editButton.textContent = "編集";
    editButton.className = "edit-button";

    editButton.addEventListener("click", function () {
      while (true) {
        const editName = prompt("新しいタスク名を入力してください", task.name);

        // キャンセルされた場合は何もしない
        if (editName === null) {
          return;
        }

        // 空文字は無効
        if (editName.trim() === "") {
          alert("空文字は無効です。新しいタスク名を入力してください");
          continue;
        }

        task.name = editName.trim();
        displayTasks();
        return;
      }
    });

    // 削除ボタンを作成
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });

      displayTasks();
    });

    // HTMLに追加
    info.appendChild(name);
    info.appendChild(date);

    li.appendChild(info);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    todoList.appendChild(li);
  });

  // タスクの件数を更新
  taskCount.textContent = "タスク：" + tasks.length + "件";
}

// 最初の画面を表示
displayTasks();
