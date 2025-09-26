const taskInput = document.querySelector("#taskInput")
    const addTask = document.querySelector("#addTask")
    const listItem = document.querySelector(".listItem")
    const clearB = document.querySelector("#clearB")
    const taskList = document.querySelector("#taskList")
    const dltTask = document.querySelector("#dltTask")
    const checkBox = document.querySelector("#checkBox")
    array = [];
    const TODO_KEY = "todos"

    function getExistingTodos() {
        const existingTodos = localStorage.getItem(TODO_KEY);
        if (existingTodos) {
            return JSON.parse(existingTodos)
        }
        return []
    }
    function renderTodos() {


        taskList.innerHTML = ""
        for (let i = 0; i < array.length; i++) {
            const element = array[i];
            const li = document.createElement("li");
            li.className = "listItem"
            if (element.isDone) {
                li.style.textDecoration = "line-through"
            } else {
                li.style.textDecoration = "none"
            }
            const checkboxIn = document.createElement("input")
            checkboxIn.type = "checkbox"
            checkboxIn.className = "check"
            checkboxIn.style.cssText = `accent-color: green;`
            checkboxIn.checked = element.isDone
            checkboxIn.addEventListener("change", (e) => {
                array[i].isDone = e.target.checked
                renderTodos();
            })

            li.append(checkboxIn)
            const inputValue = document.createTextNode(element.task)
            li.append(inputValue)
            const button = document.createElement("button");
            button.id = "dltTask";
            li.append(button)
            const icon = document.createElement("i");

            icon.className = "fa-solid fa-xmark";
            icon.addEventListener("click", function () {
                array.splice(i, 1)
                renderTodos()
            })
            li.append(icon)
            taskList.append(li)


            console.log(li)
            const checkboxes = document.querySelectorAll(".check")
        }

        localStorage.setItem(TODO_KEY, JSON.stringify(array))
    }

    const existingTodos = getExistingTodos()
    if (existingTodos.length > 0) {
        array = existingTodos
    }

    renderTodos()

    
    addTask.addEventListener("click", function () {
        if (taskInput.value === "") {
            alert("Please Enter your task");

        } else {
            array.unshift({
                task: taskInput.value,
                isDone: false
            })

            taskInput.value = ""
            renderTodos()

            // taskList.innerHTML+=`<div class="listItem">
            //     <li id="li-${array.length}" > <input type="checkbox" class="check" style="accent-color: green;">${taskInput.value}<button id="dltTask"><i class="fa-solid fa-xmark"></i></i></button></li>
            //     </div>`
            //     console.log(array);
            // taskInput.value=""
            // }



            // localStorage.setItem('taskList.value', JSON.stringify(taskList));

            clearB.addEventListener("click", function () {

                taskList.innerHTML = ""
                array = [];
                console.log(array)
            })
        }
    })