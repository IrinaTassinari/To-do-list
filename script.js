const container = document.querySelector('.container')
const form = document.querySelector('.form')
const input = document.querySelector('.form_input')
const btnAdd = document.querySelector('.form_btn')
const btnAll = document.querySelector('.get_all')

let counter = 0

const todoList = document.createElement('div')
todoList.classList.add('todo_list')

const fetchAllTodos = async() => {
    try{
        const res = await fetch('https://dummyjson.com/todos')
        if(!res.ok) {
            throw new Error ('Error fetching todos')
        }
        const { todos } = await res.json()
        return todos
    } catch (error){
        console.error(error)
    }
}
fetchAllTodos()

btnAll.addEventListener('click', () => {
    renderTodos()
})

const renderTodos = async () => {
    const todos = await fetchAllTodos()
    todos.map((todo) => {
        const element = createTodoElement(todo)
        todoList.append(element)
    })
    container.append(todoList)
    const form = document.querySelector('.form')
    const delBtn = document.createElement('button')
    const getAllBtn = document.querySelector('.get_all')
    delBtn.classList.add('delBtn')
    delBtn.innerText = 'Delete All'
    delBtn.type = 'button'
    getAllBtn.style.display = 'none'
    delBtn.addEventListener('click', () => {
        todoList.innerHTML = ''
        getAllBtn.style.display = 'block'
        delBtn.remove()
        //delBtn.style.display = 'none'
    })
    form.append(delBtn)
}

const createTodoElement = (todo) => {
    const todoItem = document.createElement('div')
    todoItem.classList.add('todo')
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = Boolean(todo.completed) 
    checkbox.name = 'checkbox_'+ todo.id
    checkbox.id = 'checkbox_' + todo.id
    checkbox.addEventListener('change',() => {
        const label = document.getElementById('label_'+ todo.id)
        label.classList.toggle('todo_label-done')
    })
    const label = document.createElement('label')
    label.id = 'label_'+todo.id
    label.htmlFor = checkbox.id
    label.innerHTML = todo.todo
    if(checkbox.checked) {
        label.classList.add('todo_label-done')
    }
    todoItem.append(checkbox,label)
    return todoItem
}

const renderSingleTodo = (todo) => {
    const el = createTodoElement(todo)
    todoList.prepend(el)
    container.append(todoList)
}

form.addEventListener('submit',(event) => {
    event.preventDefault()
    writeNewTodo(event.target[0].value)
    event.target[0].value = ''
})

const writeNewTodo = async (todo) => {
    try{
        const response = await fetch('https://dummyjson.com/todos/add', {
            method: 'POST',
            headers: { 'content-Type' : 'application/json'},
            body: JSON.stringify({
                todo,
                completed:false,
                userId: 5
            })
        })
        const data = await response.json()
        counter++
        data.id = counter
        renderSingleTodo(data)
    }catch (error) {
        console.error(error)
    }
}