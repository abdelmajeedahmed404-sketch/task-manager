
function TaskItem({ task, completeTask, editTask, deleteTask }) {

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate + 'T00:00:00') < new Date(
      new Date().toDateString()
    )

  // Confirm Delete
  function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (confirmed) {
      deleteTask(task.id)
    }
  }

  // Edit Task
  function handleEdit() {
    const newTitle = window.prompt(
      'Enter new task name:',
      task.title
    )

    if (newTitle === null || newTitle.trim() === '') return

    const newDueDate = window.prompt(
      'Enter new due date (YYYY-MM-DD), or leave empty:',
      task.dueDate || ''
    )

    if (newDueDate === null) return

    editTask(task.id, newTitle, newDueDate)
  }

  return (
    <div className="task">

      <div className="task-info">

        <span
          onClick={() => completeTask(task.id)}
          style={{
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? 'gray' : 'black',
            cursor: 'pointer'
          }}
        >
          {task.title}
        </span>

        {task.dueDate && (
          <small className={isOverdue && !task.completed ? 'overdue' : 'due-date'}>
            Due: {task.dueDate}
            {isOverdue && !task.completed && ' - Overdue'}
          </small>
        )}

      </div>

      <div>

        <button onClick={() => completeTask(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>

        <button onClick={handleEdit}>
          Edit
        </button>

        <button onClick={handleDelete}>
          Delete
        </button>

      </div>

    </div>
  )
}

export default TaskItem
