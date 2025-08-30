window.addEventListener("load", () => {
  const text = "";

  const form = document.querySelector("#todo-form");
  const input = document.querySelector("#todo-input");
  const todosParent = document.querySelector("#todos");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = input.value;

    if (!task) {
      alert("Todo task cannot be empty kindly fill in a task or todo");
      return;
    }

    const taskParent = document.createElement("div");
    taskParent.classList.add("task");

    const taskContent = document.createElement("div");
    taskContent.classList.add("content");
    taskContent.setAttribute("class", "task_content_container")

    taskParent.append(taskContent);

    const taskInput = document.createElement("input");
    taskInput.classList.add("text");
    taskInput.type = "text";
    taskInput.value = task;
    taskInput.setAttribute("readonly", "readonly");
    taskInput.setAttribute("id", "todos_input")

    //action button containers
    taskContent.append(taskInput);
    const taskActionContainer = document.createElement("div");
    taskActionContainer.classList.add("action");

    //action buttons
    const taskEditBtn = document.createElement("button");
    taskEditBtn.classList.add("edit");
    taskEditBtn.innerHTML = "Edit Todo";

    const taskDelBtn = document.createElement("button");
    taskDelBtn.classList.add("Delete");
    taskDelBtn.innerHTML = "Delete Todo";

    taskActionContainer.append(taskEditBtn, taskDelBtn);

    taskContent.append(taskActionContainer);

    todosParent.append(taskContent);

    input.value = "";

    taskEditBtn.addEventListener("click", () => {
      if (taskEditBtn.innerHTML === "Edit Todo") {
        taskInput.removeAttribute("readonly");
        taskInput.focus();
        taskEditBtn.innerHTML = "Save Todo";
      } else {
        taskInput.setAttribute("readonly", "readonly");
        taskEditBtn.innerHTML = "Edit Todo";
      }
    });

    taskDelBtn.addEventListener("click", () => {
      todosParent.removeChild(taskContent);
    });
  });

  const todos = [];

  const todo = { id: 2, task: "" };

  todos.push(todo);

  localStorage.setItem("todoList", JSON.stringify(todos));

  const todo2 = { id: 3, task: "There a new assignment get ready" };

  const newwww = [...todos, todo2];
  localStorage.setItem("todoList", JSON.stringify(newwww));

  const variableList = JSON.parse(localStorage.getItem("todoList"));
  console.log(variableList);

  const newResult = newwww.filter((val, indx) => val.id === 3);
  console.log(newResult);
  localStorage.setItem("todoList", JSON.stringify(newResult));

  //styling goes here

  const pageBody = document.querySelector(".main_body");
  const mainHeader = document.querySelector(".main_header");
  const headingOne = document.querySelector(".todo_heading");
  const todoMainForm = document.querySelector(".todo_main_form");
  const todoInputField = document.querySelector(".todo_input_class")
  const todoSubmitBtn = document.querySelector(".todo_submit_btn")
  const todosListBody = document.querySelector(".todos_list_body")
  const todosListSection = document.querySelector(".todos_list_section")
  const todosHeading = document.querySelector(".todos_heading")
  const taskContentContainer = document.querySelector(".task_content_container")
  const todosInput = document.querySelector("#todos_input")


  //Todo list heading

  pageBody.style.backgroundColor = "#f09412ff";
  mainHeader.style.display = "flex";
  mainHeader.style.flexDirection = "column";
  mainHeader.style.backgroundColor = "#240661ff";
  mainHeader.style.width = "500px";
  mainHeader.style.height = "120px";
  mainHeader.style.margin = "auto";
  mainHeader.style.borderTopRightRadius = "10px"
  mainHeader.style.borderTopLeftRadius = "10px"


  headingOne.style.textAlign = "center";
  headingOne.style.fontSize = "1.5rem";
  headingOne.style.fontFamily = "sans-serif";
  headingOne.style.color = "#ffffffff";

  todoMainForm.style.display = "flex";
  todoMainForm.style.justifyContent = "center";
  todoMainForm.style.marginTop = "25px"

  todoInputField.style.width = "280px";
  todoInputField.style.height = "30px";
  todoInputField.style.borderRadius = "5px";
  todoInputField.style.borderStyle = "none"
  todoInputField.style.marginRight = "5px"

  todoSubmitBtn.style.backgroundColor = "#f09412ff";
  todoSubmitBtn.style.width = "100px";
  todoSubmitBtn.style.borderRadius = "5px";
  todoSubmitBtn.style.border = "none";
  todoSubmitBtn.style.color = "#240661ff";
  todoSubmitBtn.style.fontSize = "0.85rem";
  todoSubmitBtn.style.fontWeight = "bolder";
  

  //Todos List content
  todosListBody.style.backgroundColor = "#240661ff";
  todosListBody.style.width = "500px";
  todosListBody.style.margin = "auto";
  todosListBody.style.height = "400px";
  todosListBody.style.marginTop = "-20px";
  todosListBody.style.borderBottomLeftRadius = "10px";
  todosListBody.style.borderBottomRightRadius = "10px";
  todosListBody.style.boxShadow = "3px 3px 5px grey";

  todosListSection.style.margin = "auto";

  todosHeading.style.textAlign = "center";
  todosHeading.style.paddingTop = "20px";
  todosHeading.style.color = "white";
  todosHeading.style.fontFamily = "tahoma";
  todosHeading.style.fontSize = "1.2rem";

  todosInput.style.marginLeft = "20px";
  todosInput.style.justifyContent = "center"
  
  todosParent.style.display = "flex"
});