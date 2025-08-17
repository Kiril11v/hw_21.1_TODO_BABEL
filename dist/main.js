"use strict";

var FormAddBtn = $('.form__btn');
var toDoList = $('.todos-wrapper');
var formInput = $('.form__input');
var STORAGE_KEY = 'todoListKey';

// getting data from localStorage 
$.loadTodos = function () {
  var data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// saving data to localStorage
$.saveTodos = function (todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

// create li
$.renderTodoItem = function (text) {
  var completed = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var $toDoListItem = $('<li></li>').addClass('todo-item');
  if (completed) {
    $toDoListItem.addClass('todo-item-checked');
  }

  // create input
  var $toDoListItemCheckbox = $('<input type="checkbox">').prop('checked', completed);
  $toDoListItem.append($toDoListItemCheckbox);

  // task completed via checkbox
  $toDoListItemCheckbox.on('change', function () {
    $toDoListItem.toggleClass('todo-item-checked', $toDoListItemCheckbox.is(':checked'));
    var todos = $.loadTodos();
    var index = $toDoListItem.index(); // превращает коллекциюHTML в массив и возвращает индекс элемента
    todos[index].completed = $toDoListItemCheckbox.is(':checked');
    $.saveTodos(todos);
  });
  toDoList.on('click', 'input[type="checkbox"]', function (event) {
    event.stopPropagation(); // does not show modal when clicked
  });

  // create span
  var $toDoListItemSpan = $('<span></span>').addClass('todo-item__description').text(text);
  $toDoListItem.append($toDoListItemSpan);

  // create button
  var $toDoListItemDelBtn = $('<button></button>').addClass('todo-item__delete').text('Видалити');
  $toDoListItem.append($toDoListItemDelBtn);
  toDoList.append($toDoListItem);
};

// loads elements /////
$(document).ready(function () {
  var todos = $.loadTodos();
  todos.forEach(function (todo) {
    return $.renderTodoItem(todo.text, todo.completed);
  });
});

// btn adds li
FormAddBtn.on('click', function () {
  var inputValue = formInput.val().trim();
  if (inputValue) {
    $.renderTodoItem(inputValue);
    var todos = $.loadTodos();
    todos.push({
      text: inputValue,
      completed: false
    });
    $.saveTodos(todos);
    formInput.val('');
  }
});

// btn delete item
toDoList.on('click', '.todo-item__delete', function (e) {
  e.stopPropagation(); // does not show modal when clicked
  var $listItem = $(this).closest('.todo-item');
  var index = $listItem.index();
  var todos = $.loadTodos();
  todos.splice(index, 1); //выбирает один элемент и удаляет из загрузки
  $.saveTodos(todos);
  $listItem.remove();
});
var modalElement = document.getElementById('myModal');
var myModal = new bootstrap.Modal(modalElement, {
  backdrop: 'static'
});
toDoList.on('click', 'li', function () {
  var text = $(this).find('.todo-item__description').text();
  $('.todoModalText').text(text);
  myModal.show();
});