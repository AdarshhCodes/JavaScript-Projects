// const addTask = document.getElementById('add-task');
// const taskContainer = document.getElementById('task-container');
// const inputTask = document.getElementById('input-text');

// addTask.addEventListener('click', function () {
//   const taskText = inputTask.value.trim();

//   if (taskText === "") {
//     alert("Please enter a task.");
//     return;
//   }

//   const task = document.createElement('div');
//   task.classList.add('task');

//   const li = document.createElement('li');
//   li.innerText = taskText;
//   task.appendChild(li);

//   const checkButton = document.createElement('button');
//   checkButton.innerHTML = '<i class="fa-solid fa-check"></i>';
//   checkButton.classList.add('checkbox');
//   task.appendChild(checkButton);

//   const deleteButton = document.createElement('button');
//   deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
//   deleteButton.classList.add('deletebox');
//   task.appendChild(deleteButton);

//   taskContainer.appendChild(task);

//   // Reset input
//   inputTask.value = "";

//   // Event: mark completed
//   checkButton.addEventListener('click', function () {
//     li.style.textDecoration = "line-through";
//     li.style.color = "#999";
//   });

//   // Event: delete task
//   deleteButton.addEventListener('click', function () {
//     task.remove();
//   });
// });

// const inputTask = document.getElementById('input-task')
// const taskContainer = document.getElementById('task-container')
// const addTask = document.getElementById('add-task')


// addTask.addEventListener('click', function () {
//   const taskText = inputTask.value.trim();
//   if (taskText === "") {
//     alert('Please Enter a Task');
//     return;
//   }
//    const task = document.createElement('div')
//    task.classList.add('task');

//    const li = document.createElement('li');
//    li.innerText = taskText;
//    task.appendChild(li);


//    const checkbutton = document.createElement('button')
//    checkbutton.innerHTML = `<i class="fa-solid fa-check"></i>`
//    checkbutton.classList.add('checkbutton')
//    task.appendChild(checkbutton)


//    const deleteButton = document.createElement("button")
//    deleteButton.innerHTML = `<i class="fa-solid fa-trash"></i>`
//    deleteButton.classList.add('deletetask')
//    task.appendChild(deleteButton)

//    taskContainer.appendChild(task)
   
//     inputTask.value = "";
    
// checkbutton.addEventListener('click', function(){
//   li.style.textDecoration = "line-through"
//   li.style.color = '#999'
// })
//  deleteButton.addEventListener('click', function(){
//    task.remove()
//  })

// })

const inputTask = document.getElementById('input-task');
const taskContainer = document.getElementById('task-container');
const addTask = document.getElementById('add-task');

addTask.addEventListener('click', function() {
  const taskText = inputTask.value.trim();
  if (taskText === "") {
    alert('Please Enter a Task');
    return;
  }

  const task = document.createElement('div');
  task.classList.add('task');

  const li = document.createElement('li');
  li.innerText = taskText;
  task.appendChild(li);

  const checkButton = document.createElement('button');
  checkButton.innerHTML = `<i class="fa-solid fa-check"></i>`;
  checkButton.classList.add('checkbutton');
  task.appendChild(checkButton);

  const deleteButton = document.createElement('button');
  deleteButton.innerHTML = `<i class="fa-solid fa-trash"></i>`;
  deleteButton.classList.add('deleteButton'); // Fixed class name
  task.appendChild(deleteButton);

  taskContainer.appendChild(task);
  inputTask.value = "";

  checkButton.addEventListener('click', function() {
    li.style.textDecoration = "line-through";
    li.style.color = '#999';
  });

  deleteButton.addEventListener('click', function() {
    task.remove();
  });
});
