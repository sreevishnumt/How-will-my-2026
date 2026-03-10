const tasks=[]

const displayTasks = () => {
    const tasksContainer = document.getElementById("tasks-container");
    const msg= document.getElementById("msg")
    if (tasks.length === 0) {
        msg.classList.remove("d-none")
    }
    else{
       msg.classList.add("d-none") 
    }
    tasksContainer.innerHTML =""
    for(let index=0 ;index < tasks.length; index++){
        tasksContainer.innerHTML +=`
        <div class="alert alert-light d-flex justify-content-between mb-2 align-item-center" role ="alert">
            <span>${tasks[index]}</span>
            <button class="btn btn-danger btn-sm" onclick="dltTask(${index})">Delete </button>
        </div>
        `;
    }
};
const addTask = () =>{
    const taskInput = document.getElementById("taskInp")
    const inputvalue =taskInput.value.trim()
    if (inputvalue.length ===0) {
        alert("tasks not Enter")
        return
    }

    tasks.push(inputvalue)
    taskInput.value = ""
    // console.log(tasks)
    displayTasks()
}
const dltTask = (index) =>{
    // console.log(index)
    tasks.splice(index, 1)
    displayTasks()
}
