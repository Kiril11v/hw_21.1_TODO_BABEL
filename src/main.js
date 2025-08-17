

const FormAddBtn = $('.form__btn');
const toDoList = $('.todos-wrapper');
const formInput = $('.form__input');

const STORAGE_KEY = 'todoListKey'; 

// getting data from localStorage 
$.loadTodos = function() {           
    const data = localStorage.getItem(STORAGE_KEY); 
    return data ? JSON.parse(data) : [];
}

// saving data to localStorage
$.saveTodos = function(todos) {            
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// create li
$.renderTodoItem = function(text, completed = false) {
    const $toDoListItem = $('<li></li>').addClass('todo-item'); 
    if (completed) {
        $toDoListItem.addClass('todo-item-checked');
    }

    // create input
    const $toDoListItemCheckbox = $('<input type="checkbox">').prop('checked', completed);
    $toDoListItem.append($toDoListItemCheckbox);

    // task completed via checkbox
    $toDoListItemCheckbox.on('change', ()=> {
        $toDoListItem.toggleClass('todo-item-checked', $toDoListItemCheckbox.is(':checked')); 

        const todos = $.loadTodos();
        const index =  $toDoListItem.index(); // превращает коллекциюHTML в массив и возвращает индекс элемента
        todos[index].completed = $toDoListItemCheckbox.is(':checked');
        $.saveTodos(todos);
    });

    toDoList.on('click', 'input[type="checkbox"]', function(event) {
    event.stopPropagation(); // does not show modal when clicked
});


    // create span
    const $toDoListItemSpan = $('<span></span>')
        .addClass('todo-item__description')
        .text(text);
    $toDoListItem.append($toDoListItemSpan);

    // create button
    const $toDoListItemDelBtn = $('<button></button>')
        .addClass('todo-item__delete')
        .text('Видалити');
    $toDoListItem.append($toDoListItemDelBtn);

    toDoList.append($toDoListItem);
}

// loads elements /////
$(document).ready(()=> {  
    const todos = $.loadTodos();
    todos.forEach(todo => $.renderTodoItem(todo.text, todo.completed));
});

// btn adds li
FormAddBtn.on('click', () => {  
    const inputValue = formInput.val().trim();

    if (inputValue){
        $.renderTodoItem(inputValue);

        const todos = $.loadTodos();
        todos.push({ text: inputValue, completed: false});
        $.saveTodos(todos);

        formInput.val('');
    }
});

 // btn delete item
toDoList.on('click', '.todo-item__delete', function(e) {  
            e.stopPropagation(); // does not show modal when clicked
            const $listItem = $(this).closest('.todo-item');
            const index = $listItem.index();

            const todos = $.loadTodos();
            todos.splice(index, 1); //выбирает один элемент и удаляет из загрузки
            $.saveTodos(todos);

            $listItem.remove();
});

const modalElement = document.getElementById('myModal');
const myModal = new bootstrap.Modal(modalElement, { backdrop: 'static' });



toDoList.on('click', 'li', function() {
  const text = $(this).find('.todo-item__description').text();

  $('.todoModalText').text(text);
myModal.show()
})