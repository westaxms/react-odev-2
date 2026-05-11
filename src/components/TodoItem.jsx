import { useState } from "react"

function TodoItem({
  task,
  deleteTask,
  toggleTask,
  editTask,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [newText, setNewText] = useState(task.text)

  function handleEdit() {
    if (newText.trim() === "") return

    editTask(task.id, newText)
    setIsEditing(false)
  }

  return (
    <div className="task-item">
      <div className="left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          <span className={task.completed ? "completed" : ""}>
            {task.text}
          </span>
        )}
      </div>

      <div className="buttons">
        {isEditing ? (
          <button onClick={handleEdit}>
            save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}>
            edit
          </button>
        )}

        <button onClick={() => deleteTask(task.id)}>
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem