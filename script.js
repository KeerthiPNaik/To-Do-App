const inputVal = document.getElementById("todoInput"),
    listItems = document.getElementById("listItems"),
    addUpdateClick = document.getElementById("addUpdateClick");
    let updateText;
    alertMessage = document.getElementById("alertMessage");
    

    inputVal.addEventListener("keypress",function(e){
        if(e.key === "Enter"){
            addUpdateClick.click();
        }
    });
    function createData(){
        if(inputVal.value === ""){
            alert("Please Enter your To Do Task");
            inputVal.focus();
        }
        else{
            let li = document.createElement("li");
            const todoItems = `<div ondblclick="completeTodoItem(this)">${inputVal.value}</div><div><img class="edit todo-controls" onclick="updateItems(this);" src="img/editIcon.svg"/><img class="delete todo-controls" onclick="deleteItems(this);" src="img/deleteIcon.png"/></div>`;
            li.innerHTML = todoItems;
            listItems.appendChild(li);
            inputVal.value = "";
            alert("Task inserted successfully");            
        }
    }  

    function completeTodoItem(e){
        if(e.parentElement.querySelector("div").style.textDecoration === ""){
            e.parentElement.querySelector("div").style.textDecoration = "line-through";
        }
    }

    function updateSelectionItems(){
        if(updateText){
        updateText.innerText = inputVal.value;
        addUpdateClick.setAttribute("onclick","completeTodoItem()");
        addUpdateClick.setAttribute("src","img/plusIcon.png");
        inputVal.value = "";
        }
        else{
            alert("${updateText} is not defined");
        }
    }

    function updateItems(e){
        if(e.parentElement.parentElement.querySelector("div").style.textDecoration === ""){
            inputVal.value = e.parentElement.parentElement.querySelector("div").innerText;
            addUpdateClick.setAttribute("onclick","updateSelectionItems();");
            addUpdateClick.setAttribute("src","img/refreshIcon.png");
            updateText = e.parentElement.parentElement.querySelector("div");
        }
    }
    function deleteItems(e){
        let deleteValue = e.parentElement.parentElement.querySelector("div").innerText;
        if(confirm(`Are you sure? Do you want to delete this ${deleteValue}!!`)){
            e.parentElement.parentElement.parentElement.querySelector("li").remove();
        }
    }