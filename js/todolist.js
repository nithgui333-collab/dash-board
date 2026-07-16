const input = document.getElementById("todo-input");
const btnAdd = document.getElementById("add-btn");
const listItem = document.getElementById("todo-list");
const msg = document.getElementById("message");
const val = document.getElementById("validate");

// ===> update status and count all element
function updateStatus() {
  const all = document.querySelectorAll(".todo-item");
  const complete = document.querySelectorAll(".todo-item .completed");

  const emptyMsg = document.getElementById("empty-msg");
  if (all.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  const totalAll = document.getElementById("total-count");
  totalAll.innerText = all.length;

  const totalComplete = document.getElementById("done-count");
  totalComplete.innerText = complete.length;

  const totalPanding = document.getElementById("pending-count");
  totalPanding.innerText = all.length - complete.length;
}

//=====> edit infor
function editItem(element) {
  const itemText =
    element.parentElement.previousElementSibling.lastElementChild;
  const newText = prompt("Update here:", itemText.innerText);
  if (newText !== null && newText.trim() !== "") {
    itemText.innerText = newText;
    msg.innerText = "Update Successfully!";
    setTimeout(() => (msg.innerText = ""), 2000);
  }
}

// ===> task complete
function toggleComplete(checkbox) {
  const txtSpan = checkbox.nextElementSibling;
  txtSpan.classList.toggle("completed", checkbox.checked);
  updateStatus();
}

//====> add task
btnAdd.addEventListener("click", () => {
  if (input.value.trim() === "") {
    val.innerText = "Input please!";
    setTimeout(() => (val.innerText = ""), 2000);
    return;
  }

  const item = document.createElement("div");
  item.className = "todo-item";
  item.innerHTML = `
        <div class="check-action">
            <input type="checkbox" onchange="toggleComplete(this)">
            <span>${input.value}</span>
        </div>
       <div class="actions">
            <span onclick="editItem(this)"><i class="bi bi-pencil-square"></i></span>
            <span class="delete-btn"><i class="bi bi-x-circle" style="color:red"></i> </span>
        </div>
    `;
  const deleteBtn = item.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    item.remove(); 
    updateStatus(); 
  });

  listItem.appendChild(item);
  input.value = "";
  msg.innerText = "Create Successfully!";
  setTimeout(() => (msg.innerText = ""), 2000);

  updateStatus();
});
