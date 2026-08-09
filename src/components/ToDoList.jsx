import ToDoItem from "./ToDoItem";

function ToDoList ({ todos, onToggle, onDelete, onEdit}) {
    return (
        <div className="todo-list">
            {todos.length === 0 ? (
                <p className="empty-message">
                    No tasks yet. Add your first task!
                </p>
            ) : (
                todos.map((todo) => (
                    <ToDoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    />
                ))
            )}
        </div>
    );
}

export default ToDoList;
