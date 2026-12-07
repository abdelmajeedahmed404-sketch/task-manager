
function Statistics({ totalTasks, completedTasks, pendingTasks }) {
  return (
    <div className="statistics">

      <div className="stat-card">
        <h3>{totalTasks}</h3>
        <p>All Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{completedTasks}</h3>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h3>{pendingTasks}</h3>
        <p>Pending</p>
      </div>

    </div>
  )
}

export default Statistics
