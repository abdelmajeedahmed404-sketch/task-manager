
import { useState, useEffect } from 'react'
import './App.css'

import useTasks from './hooks/useTasks'

import Header from './components/Header'
import Statistics from './components/Statistics'
import ProgressBar from './components/ProgressBar'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Toast from './components/Toast'

function App() {

  const {
    tasks,
    addTask,
    deleteTask,
    editTask,
    completeTask
  } = useTasks()

  const [taskName, setTaskName] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const [toast, setToast] = useState({
    message: '',
    type: 'success'
  })

  // Show Notification
  function showToast(message, type = 'success') {
    setToast({ message, type })
  }

  // Hide Notification
  useEffect(() => {
    if (!toast.message) return

    const timer = setTimeout(() => {
      setToast({ message: '', type: 'success' })
    }, 3000)

    return () => clearTimeout(timer)
  }, [toast])

  // Statistics
  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length

  // Progress
  const progress = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100)

  // Search
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Filter
  const visibleTasks = filteredTasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  // Add Task
  function handleAddTask() {
    if (taskName.trim() === '') {
      showToast('Please enter a task name', 'error')
      return
    }

    if (dueDate && dueDate < new Date().toLocaleDateString('en-CA')) {
      showToast('Please choose a future date', 'error')
      return
    }

    addTask(taskName, dueDate)

    setTaskName('')
    setDueDate('')

    showToast('Task added successfully!')
  }

  // Delete Task
  function handleDeleteTask(id) {
    deleteTask(id)
    showToast('Task deleted successfully!')
  }

  // Edit Task
  function handleEditTask(id, title, date) {
    editTask(id, title, date)
    showToast('Task updated successfully!')
  }

  // Complete Task
  function handleCompleteTask(id) {
    completeTask(id)
    showToast('Task status updated!')
  }

  return (
    <div className="container">

      <Toast
        message={toast.message}
        type={toast.type}
      />

      <Header />

      <Statistics
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        pendingTasks={pendingTasks}
      />

      <ProgressBar
        progress={progress}
        completedTasks={completedTasks}
        totalTasks={totalTasks}
      />

      <TaskForm
        taskName={taskName}
        setTaskName={setTaskName}
        dueDate={dueDate}
        setDueDate={setDueDate}
        addTask={handleAddTask}
      />

      {/* Search */}
      <div className="search-input">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
      </div>

      <TaskList
        tasks={visibleTasks}
        completeTask={handleCompleteTask}
        editTask={handleEditTask}
        deleteTask={handleDeleteTask}
      />

    </div>
  )
}

export default App
