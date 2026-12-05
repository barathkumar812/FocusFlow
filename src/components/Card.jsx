
function Card({ task, onToggle, onDelete }) {
    return (
        <div className="task-card">

            <div>
                <h3 className={task.completed ? "completed" : ""}>
                    {task.title}
                </h3>

                <p>{task.description}</p>
            </div>

            <div className="card-actions">

                <button onClick={() => onToggle(task.id)}>
                    {task.completed ? "Undo" : "Complete"}
                </button>

                <button onClick={() => onDelete(task.id)}>
                    Delete
                </button>

            </div>

        </div>
    );
}

export default Card;
