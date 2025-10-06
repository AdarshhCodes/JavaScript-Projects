

const addTask = document.getElementById('add-task');
const taskContainer = document.getElementById('task-container');
const inputTask = document.getElementById('input-text');

addTask.addEventListener('click', function () {
    if (inputTask.value.trim() === "") {
        alert("Enter a Task");
        return;
    }

    let task = document.createElement('div');
    task.classList.add('task');

    let li = document.createElement('li');
    li.innerText = inputTask.value;
    task.appendChild(li);

    let checkbutton = document.createElement("button");
    checkbutton.innerHTML = '<i class="fa-solid fa-check"></i>';
    checkbutton.classList.add("checkbox");
    task.appendChild(checkbutton);

    let deletebutton = document.createElement("button");
    deletebutton.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deletebutton.classList.add("deletebox");
    task.appendChild(deletebutton);

    taskContainer.appendChild(task);
    inputTask.value = "";

    checkbutton.addEventListener('click', function () {
        li.style.textDecoration = "line-through";
    });

    deletebutton.addEventListener('click', function () {
        task.remove();
    });
});
