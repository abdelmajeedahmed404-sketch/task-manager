
function TaskForm({
  taskName,
  setTaskName,
  dueDate,
  setDueDate,
  addTask
}) {
  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter a new task..."
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>
    </div>
  )
}

export default TaskForm
