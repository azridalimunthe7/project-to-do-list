// Ambil elemen
const partInput = document.getElementById("partInput");
const addButton = document.getElementById("addButton");
const activityList = document.getElementById("activityList");
const activityDone = document.getElementById("activityDone");
const clearAllButton = document.getElementById("clearAllButton");
const prioritySelect = document.getElementById("priority");
const inputDate = document.getElementById("inputDate");

// Tambahkan tugas baru
addButton.addEventListener("click", addTask);
partInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = partInput.value.trim();
  const dateValue = inputDate.value;
  const priorityValue = prioritySelect.value;

  if (taskText === "") return;
  if (dateValue === "") return;

  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.textContent = `${taskText} — ${dateValue} — Prioritas: ${priorityValue}`;

  // Tombol hapus satu per satu
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.color = "white";
  deleteBtn.style.backgroundColor = "red";
  deleteBtn.style.border = "none";
  deleteBtn.style.borderRadius = "5px";
  deleteBtn.style.cursor = "pointer";

  // Event tombol hapus
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  // Event ketika checkbox diklik
  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      span.classList.add("completed");
      activityDone.appendChild(li);
    } else {
      span.classList.remove("completed");
      activityList.appendChild(li);
    }
  });

  // Gabungkan elemen
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Masukkan elemen yang sudah digabung ke dalam daftar pekerjaan
  activityList.appendChild(li);

  // Bersihkan input
  partInput.value = "";
  prioritySelect.value = "Low";
  inputDate.value = "";
}

// Hapus semua to-do
clearAllButton.addEventListener("click", function () {
  activityList.innerHTML = "";
  activityDone.innerHTML = "";
});
