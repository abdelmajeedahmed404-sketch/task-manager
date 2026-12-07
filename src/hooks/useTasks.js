
import { useState, useEffect } from 'react'

function useTasks() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            id: 1,
            title: 'Learn React',
            completed: false,
            dueDate: ''
          },
          {
            id: 2,
            title: 'Practice JavaScript',
            completed: false,
            dueDate: ''
          }
        ]
  })

  // Save Tasks
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add Task
  function addTask(taskName, dueDate) {
    if (taskName.trim() === '') return

    const newTask = {
      id: Date.now(),
      title: taskName.trim(),
      completed: false,
      dueDate
    }

    setTasks((prevTasks) => [...prevTasks, newTask])
  }

  // Delete Task
  function deleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }

  // Edit Task
  function editTask(id, newTitle, newDueDate) {
    if (newTitle.trim() === '') return

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: newTitle.trim(),
              dueDate: newDueDate
            }
          : task
      )
    )
  }

  // Complete Task
  function completeTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  return {
    tasks,
    addTask,
    deleteTask,
    editTask,
    completeTask
  }
}

export default useTasks
