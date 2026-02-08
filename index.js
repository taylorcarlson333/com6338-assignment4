const form = document.getElementById("add-todo");
const input = form.querySelector("input");
const todoList = document.getElementById("todo-list");

function submitTask(e) {
  e.preventDefault(); 

  const task = input.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  const button = document.createElement("button");

  button.textContent = task;

  button.addEventListener("click", function () {
    if (button.style.textDecoration !== "line-through") {
      button.style.textDecoration = "line-through";
    } else {
      li.remove();
    }
  });

  li.appendChild(button);
  todoList.appendChild(li);

  input.value = "";
}

form.addEventListener("submit", submitTask);
