import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./TodoList.css";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "sample task", id: uuidv4(), isDone: false }
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    if (newTodo.trim() === "") return;

    setTodos((prevTodos) => [
      ...prevTodos,
      { task: newTodo, id: uuidv4(), isDone: false }
    ]);
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  let markallDone = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => ({ ...todo, isDone: true }))
    );
  };

  let markasDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isDone: true } : todo
      )
    );
  };

  return (
    <div className="todo-container">
  <h1>Todo List</h1>

  <div className="input-row">
    <input
      className="todo-input"
      placeholder="Add a task"
      value={newTodo}
      onChange={updateTodoValue}
    />
    <button className="btn add-btn" onClick={addNewTask}>
      Add
    </button>
  </div>

  <h3>Tasks</h3>

  <ul>
    {todos.map((todo) => (
      <li key={todo.id}>
        <span
          className={`task-text ${todo.isDone ? "task-done" : ""}`}
        >
          {todo.task}
        </span>

        <div className="task-actions">
          <button
            className="btn delete-btn"
            onClick={() => deleteTodo(todo.id)}
          >
            Delete
          </button>
          <button
            className="btn done-btn"
            onClick={() => markasDone(todo.id)}
          >
            Done
          </button>
        </div>
      </li>
    ))}
  </ul>

  <button className="mark-all-btn" onClick={markallDone}>
    Mark All as Done
  </button>
</div>
  )
}