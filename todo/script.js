let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

let total = 0;

addBtn.addEventListener("click", function () {

    if(taskInput.value == ""){
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");

    let task = document.createElement("p");
    task.innerText = taskInput.value;
    task.className = "task-text";

    let status = document.createElement("p");
    status.innerText = "Status: Pending";
    status.className = "status";

    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";
    doneBtn.className = "doneBtn";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "deleteBtn";

    doneBtn.addEventListener("click", function(){

        task.classList.toggle("done");

        if(task.classList.contains("done")){
            status.innerText = "Status: Completed";
        }
        else{
            status.innerText = "Status: Pending";
        }

    });

    deleteBtn.addEventListener("click", function(){

        li.remove();

        total--;

        taskCount.innerText = total;

    });

    li.appendChild(task);
    li.appendChild(status);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    total++;

    taskCount.innerText = total;

    taskInput.value = "";

});