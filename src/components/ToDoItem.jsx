function ToDoItem({ todo, onToggle, onDelete, onEdit }) {
    return (
        <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
           <div className="todo-content">
            <input type="checkbox" checked={todo.complete} onChange={() => ontoggle(todo.id)}/>

            <span>{todo.text}</span>
           </div>

           <div className="todo-action">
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