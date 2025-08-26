const choreInput = document.getElementById("chore-input");
const addButton = document.getElementById("add-button");
const deleteAllButton = document.getElementById("delete-all-button");
const choresList = document.getElementById("chores-list");

let listOfChores = [];

const choresFromLocalStorage = JSON.parse(localStorage.getItem("chores"));

if (choresFromLocalStorage) {
  listOfChores = choresFromLocalStorage;
  render(listOfChores);
}

addButton.addEventListener("click", function () {
  const chore = choreInput.value.trim();
  if (chore && !listOfChores.includes(chore)) {
    listOfChores.push({ text: chore, done: false });
    choreInput.value = "";
    localStorage.setItem("chores", JSON.stringify(listOfChores));
    render(listOfChores);
  }
});

function render(list) {
  let choreLi = "";
  list.forEach((el, i) => {
    choreLi += `<li>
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
