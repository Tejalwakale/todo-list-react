import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";


function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");



  // Add a new task
  const addTodo = () => {
    if (input.trim() === "") {
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  // Mark task as completed/uncompleted
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Delete a task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Edit a task
  const editTodo = (id) => {
    const todoToEdit = todos.find((todo) => todo.id === id);

    const newText = prompt("Edit your task:", todoToEdit.text);

    if (newText !== null && newText.trim() !== "") {
      setTodos(
        todos.map((todo) =>
          todo.id === id
            ? { ...todo, text: newText }
            : todo
        )
      );
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <div className="add-todo">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTodo();
              }
            }}
          />

          <button onClick={addTodo}>Add Task</button>
        </div>

        <p className="task-count">
              Total Tasks: {todos.length}
        </p>

        <ToDoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </main>
    </div>
  );
}

export default App;