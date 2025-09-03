const choreInput = document.getElementById("chore-input");
const addButton = document.getElementById("add-button");
const deleteAllButton = document.getElementById("delete-all-button");
const choresList = document.getElementById("chores-list");

let listOfChores = [];
let draggedItem = null;

const choresFromLocalStorage = JSON.parse(localStorage.getItem("chores"));

if (choresFromLocalStorage) {
  listOfChores = choresFromLocalStorage;
  render(listOfChores);
}

choreInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addChore();
  }
});

function addChore() {
  const chore = choreInput.value.trim();
  if (chore && !listOfChores.includes(chore)) {
    listOfChores.push({ text: chore, done: false });
    choreInput.value = "";
    localStorage.setItem("chores", JSON.stringify(listOfChores));
    render(listOfChores);
  }
}

addButton.addEventListener("click", addChore);

function render(list) {
  let choreLi = "";
  list.forEach((el, i) => {
    choreLi += `<li draggable="true">
        <span class="chore-text ${el.done ? "done" : ""}"  >${el.text}</span>
        <input type="checkbox" data-index="${i}" class="chore-checkbox" 
        ${el.done ? "checked" : ""} />
        <button class="chore-btn-delete" data-index="${i}">X</button>
    </li>`;
  });
  choresList.innerHTML = choreLi;
}

deleteAllButton.addEventListener("dblclick", function () {
  listOfChores = [];
  localStorage.removeItem("chores");
  render(listOfChores);
});

choresList.addEventListener("click", function (event) {
  const indexEl = Number(event.target.dataset.index);

  if (event.target.classList.contains("chore-btn-delete")) {
    listOfChores.splice(indexEl, 1);
    localStorage.setItem("chores", JSON.stringify(listOfChores));
    render(listOfChores);
  } else if (event.target.classList.contains("chore-checkbox")) {
    const span = event.target.parentElement.querySelector(".chore-text");
    listOfChores[indexEl].done = event.target.checked;
    event.target.checked
      ? span.classList.add("done")
      : span.classList.remove("done");
    localStorage.setItem("chores", JSON.stringify(listOfChores));
  }
});

choresList.addEventListener("dragstart", (event) => {
  draggedItem = event.target;
  draggedItem.classList.add("dragging");
});

choresList.addEventListener("dragend", (event) => {
  draggedItem.classList.remove("dragging");
  const newList = [];
  choresList.querySelectorAll("li").forEach((li) => {
    const index = li.querySelector(".chore-checkbox").dataset.index;
    newList.push(listOfChores[index]);
  });
  listOfChores = newList;
  localStorage.setItem("chores", JSON.stringify(listOfChores));
  render(listOfChores);
  draggedItem = null;
});

choresList.addEventListener("dragover", (event) => {
  event.preventDefault();
  const element = event.target.closest("li");
  if (element.tagName === "LI" && element !== draggedItem) {
    const rect = element.getBoundingClientRect();
    const next = (event.clientY - rect.top) / (rect.bottom - rect.top) > 0.5;
    choresList.insertBefore(draggedItem, next ? element.nextSibling : element);
  }
});
