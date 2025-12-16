/*document.addEventListener("DOMContentLoaded",()=>{
    const todoinput=document.getElementById("to-do-input")
    const addtaskbutton=document.getElementById("add-task-btn")
    const todolist=document.getElementById("todo-list")
    let task= JSON.parse(localStorage.getItem("task")) || []
    task.forEach(task => rendertask(task))
    addtaskbutton.addEventListener("click",() =>{
        const tasktext=todoinput.value.trim()
        if(tasktext ==="") return
        const newtask={
          id:Date.now(),
          text:tasktext,
          completed:false,
        }
        task.push(newtask)
        savetask()
        todoinput.value=""
        console.log(task)
    })
    function rendertask(task){
        const li=document.createElement("li")
        li.setAttribute("data-id",task.id)
        li.innerHTML=`
        <span>${task.text}</span>
        <button>delete</button>
        `
        li.addEventListener("click", (e)=>{
            if(e.target.tagname==="button") return
            task.completed=!task.completed
            li.classList.toggle("completed")
            savetask()

        })
        li.querySelector("button").addEventListener("click",(e)=>{
            e.stopPropagation()
            task=task.filter((t) =>t.id !==task)
            li.remove()
            savetask()
        })
        todolist.appendChild(li)
        

    }

    function savetask(){
      localStorage.setItem("task",JSON.stringify(task))
}
})*/

document.addEventListener("DOMContentLoaded", () => {
    const todoinput = document.getElementById("to-do-input");
    const addtaskbutton = document.getElementById("add-task-btn");
    const todolist = document.getElementById("todo-list");

    let task = JSON.parse(localStorage.getItem("task")) || [];

    // Render existing tasks
    task.forEach(t => rendertask(t));

    // Add Task
    addtaskbutton.addEventListener("click", () => {
        const tasktext = todoinput.value.trim();
        if (tasktext === "") return;

        const newtask = {
            id: Date.now(),
            text: tasktext,
            completed: false,
        };

        task.push(newtask);
        savetask();
        rendertask(newtask);   // <--- important to show task on screen

        todoinput.value = "";
    });

    // Render Task Function
    function rendertask(t) {
        const li = document.createElement("li");
        li.setAttribute("data-id", t.id);

        li.innerHTML = `
            <span>${t.text}</span>
            <button>delete</button>
        `;

        // Toggle task completed
        li.addEventListener("click", (e) => {
            if (e.target.tagName === "BUTTON") return;

            t.completed = !t.completed;
            li.classList.toggle("completed");
            savetask();
        });

        // Delete task
        li.querySelector("button").addEventListener("click", (e) => {
            e.stopPropagation();

            task = task.filter((item) => item.id !== t.id); // correct delete
            li.remove();
            savetask();
        });

        // Apply completed class after loading from localStorage
        if (t.completed) {
            li.classList.add("completed");
        }

        todolist.appendChild(li);
    }

    // Save to localStorage
    function savetask() {
        localStorage.setItem("task", JSON.stringify(task));
    }
});
