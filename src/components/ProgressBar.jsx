
function ProgressBar({ progress, completedTasks, totalTasks }) {
  return (
    <div className="progress-section">

      <div className="progress-header">
        <h3>Task Progress</h3>
        <span>{progress}%</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p>
        {completedTasks} of {totalTasks} tasks completed
      </p>

    </div>
  )
}

export default ProgressBar
