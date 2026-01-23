/* === Pengambilan Element === */
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const addTask = document.getElementById("addTask");

const taskList = document.getElementById("taskList");
const doneList = document.getElementById("doneList");

const clearTaskListBtn = document.getElementById("clearTaskList");
const clearDoneListBtn = document.getElementById("clearDoneList");

/* === Tombol Hapus Semua di TaskList === */
clearTaskListBtn.onclick = () => {
  taskList.innerHTML = "";
};

/* === Tombol Hapus Semua di DoneList === */
clearDoneListBtn.onclick = () => {
  doneList.innerHTML = "";
};

/* === Tombol Tambah === */
addTask.addEventListener("click", () => {
  if (taskInput.value === "") return alert("Task harus diisi");

  const li = document.createElement("li");

  const content = document.createElement("div");
  content.classList.add("task-content");

  const info = document.createElement("div");
  info.innerHTML = `
    <strong>${taskInput.value}</strong><br />
    <small>${taskDate.value || "Tanpa tanggal"}</small>
  `;

  const badge = document.createElement("span");
  badge.classList.add("badge", taskPriority.value.toLowerCase());
  badge.textContent = taskPriority.value;

  content.appendChild(info);
  content.appendChild(badge);

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const btnDone = document.createElement("button");
  btnDone.textContent = "✓ Selesai";
  btnDone.classList.add("btn-done");

  const btnDelete = document.createElement("button");
  btnDelete.textContent = "X Hapus";
  btnDelete.classList.add("btn-delete");

  actions.appendChild(btnDone);
  actions.appendChild(btnDelete);

  /* Tombol Selesai */
  btnDone.onclick = () => {
    li.classList.add("completed");
    const doneItem = li.cloneNode(true);
    doneItem.classList.remove("completed");

    const doneActions = doneItem.querySelector(".actions");
    doneActions.innerHTML = "";

    const doneDeleteBtn = document.createElement("button");
    doneDeleteBtn.textContent = "X Hapus";
    doneDeleteBtn.classList.add("btn-delete");

    doneDeleteBtn.onclick = () => {
      doneItem.remove();
    };

    doneActions.appendChild(doneDeleteBtn);
    doneList.appendChild(doneItem);
    btnDone.disabled = true;
  };

  /* Tombol Hapus */
  btnDelete.onclick = () => {
    li.remove();
  };

  li.appendChild(content);
  li.appendChild(actions);

  taskList.appendChild(li);

  taskInput.value = "";
  taskDate.value = "";
  taskPriority.value = "Low";
});
