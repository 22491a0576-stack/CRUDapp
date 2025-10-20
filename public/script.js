const baseURL = "http://localhost:5000";

async function loadTasks() {
  const res = await fetch(`${baseURL}/read`);
  const tasks = await res.json();
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach(t => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${t.task}</span>
      <div>
        <button onclick="editTask(${t.id}, '${t.task}')">Edit</button>
        <button onclick="deleteTask(${t.id})">Delete</button>
      </div>`;
    list.appendChild(li);
  });
}

async function addTask() {
  const task = document.getElementById("taskInput").value;
  await fetch(`${baseURL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task })
  });
  document.getElementById("taskInput").value = "";
  loadTasks();
}

async function editTask(id, oldTask) {
  const newTask = prompt("Edit your task:", oldTask);
  if (newTask) {
    await fetch(`${baseURL}/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: newTask })
    });
    loadTasks();
  }
}

async function deleteTask(id) {
  await fetch(`${baseURL}/delete/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();
