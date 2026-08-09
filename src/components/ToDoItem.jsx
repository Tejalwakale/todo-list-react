function ToDoItem({ todo, onToggle, onDelete, onEdit }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            opacity: todo.completed ? 0.6 : 1,
          }}
        >
          {todo.text}
        </span>
      </div>

      <div className="todo-actions">
        <button onClick={() => onEdit(todo.id)}>
          Edit
        </button>

        <button onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>

    </div>
  );
}

export default ToDoItem;