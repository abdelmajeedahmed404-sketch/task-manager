
import TaskItem from './TaskItem'

function TaskList({ tasks, completeTask, editTask, deleteTask }) {
  return (
    <div className="tasks">

      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            completeTask={completeTask}
            editTask={editTask}
            deleteTask={deleteTask}
          />
        ))
      )}

    </div>
  )
}

export default TaskList
