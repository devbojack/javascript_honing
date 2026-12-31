const todoList = [];
const todoList2 = [];
const listElement = document.querySelector('.js-todo-list');
const objectListElement = document.querySelector('.js-object-list');
const todoObjectList = [];

function handleKeyDown(event) {
    if (event.key === 'Enter') {
        addTodo();
    }
}

function addTodo() {
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;
    if (name) {
        todoList.push(name);
    }
    console.log(todoList);
    inputElement.value = '';
}

function addTodoList() {
    const inputElement = document.querySelector('.js-list-input');
    const name = inputElement.value;
    if (name) {
        todoList2.push(name);
    }
    inputElement.value = '';
    renderTodoList();

}

function renderTodoList() {
    let todoListHTML = '';
    for (let index = 0; index < todoList2.length; index++) {
        const todo = todoList2[index];
        html = `<p>${todo}
        <button onclick="
            todoList2.splice(${index}, 1);
            renderTodoList();
        "> Delete </button>
        </p> 
        `;
        todoListHTML += html;
    }

    listElement.innerHTML = todoListHTML;

}

function handle2KeyDown(event) {
    if (event.key === 'Enter') {
        addTodoList();
    }
}

//  TOdo List
function addObjectToList() {
    const inputNameElement = document.querySelector('.js-todo-name-input');
    const inputDateElement = document.querySelector('.js-todo-date-input');
    const nameValue = inputNameElement.value;
    const dateValue = inputDateElement.value;
    if (nameValue && dateValue) {
        let newTodo = {
            name: nameValue,
            dueDate: dateValue
        };
        todoObjectList.push(newTodo);
        inputDateElement.value = '';
        inputNameElement.value = '';
    }
    renderObjectList();
}

function renderObjectList() {
    let htmlList = [];
    for (let i = 0; i < todoObjectList.length; i++) {
        const todo = todoObjectList[i];
        const { name, dueDate } = todo;
        const html = `
            <div>${name}</div>
            <div>${dueDate}</div>
            <button class="delete-btn"; onclick="
                    todoObjectList.splice(${i}, 1);
                    renderObjectList();
                ">Delete
            </button>
        `;
        htmlList += html;
    }
    objectListElement.innerHTML = htmlList;
}

function handleObjectKeyDown(event) {
    if (event.key === 'Enter') {
        addObjectToList();
    }
}
