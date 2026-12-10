import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  // Format date as YYYY-MM-DD using local date
  const formatDate = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  // Fetch todos from backend
  useEffect(() => {
    fetch('http://localhost:8080/todos')
      .then((response) => response.json())
      .then((data) => setTodos(data))
      .catch((error) => console.error('Error fetching todos:', error))
  }, [])

  // Add Todo
  const addTodo = async () => {
    if (title.trim() === '') return

    try {
      const response = await fetch('http://localhost:8080/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title,
          completed: false,
        }),
      })

      if (!response.ok) {
        throw new Error('Todo could not be added')
      }

      const newTodo = await response.json()
      setTodos((prevTodos) => [...prevTodos, newTodo])
      setTitle('')
    } catch (error) {
      console.error('Error adding todo:', error)
      alert('Todo add nahi hua. Backend check karo.')
    }
  }

  // Complete / Uncomplete Todo
  const toggleTodo = async (todo) => {
    try {
      const response = await fetch(`http://localhost:8080/todos/${todo.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...todo,
          completed: !todo.completed,
        }),
      })

      if (!response.ok) {
        throw new Error('Todo could not be updated')
      }

      const updatedTodo = await response.json()

      setTodos((prevTodos) =>
        prevTodos.map((item) =>
          item.id === updatedTodo.id ? updatedTodo : item
        )
      )
    } catch (error) {
      console.error('Error updating todo:', error)
      alert('Todo update nahi hua.')
    }
  }

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/todos/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Todo could not be deleted')
      }

      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
    } catch (error) {
      console.error('Error deleting todo:', error)
      alert('Todo delete nahi hua.')
    }
  }

  // Count completed tasks for each date
  const activityMap = {}

  todos.forEach((todo) => {
    if (todo.completed && todo.completedAt) {
      activityMap[todo.completedAt] =
        (activityMap[todo.completedAt] || 0) + 1
    }
  })

  // Generate calendar dates for the last year
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const calendarDates = []
  const firstDate = new Date(today)
  firstDate.setDate(today.getDate() - 364)

  // Align calendar to Sunday
  firstDate.setDate(firstDate.getDate() - firstDate.getDay())

  const currentDate = new Date(firstDate)

  while (currentDate <= today) {
    calendarDates.push({
      date: formatDate(currentDate),
      count: activityMap[formatDate(currentDate)] || 0,
      future: false,
    })

    currentDate.setDate(currentDate.getDate() + 1)
  }

  // Current streak calculation
  const activeDates = new Set(
    Object.keys(activityMap).filter((date) => activityMap[date] > 0)
  )

  const todayString = formatDate(today)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  let streakDate = new Date(today)

  if (!activeDates.has(todayString)) {
    streakDate = yesterday
  }

  let currentStreak = 0

  while (activeDates.has(formatDate(streakDate))) {
    currentStreak++
    streakDate.setDate(streakDate.getDate() - 1)
  }

  const totalCompleted = todos.filter(
    (todo) => todo.completed
  ).length

  // Activity color level
  const getActivityLevel = (count) => {
    if (count === 0) return 'level-0'
    if (count === 1) return 'level-1'
    if (count <= 3) return 'level-2'
    return 'level-3'
  }

  return (
    <div className="app">
      <div className="todo-container">

        <h1>My Todo Dashboard</h1>
        <p className="subtitle">
          Organize your day, one task at a time.
        </p>

        {/* Dashboard Statistics */}
        <div className="stats-container">

          <div className="stat-card">
            <h2>{todos.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{totalCompleted}</h2>
            <p>Completed Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{currentStreak} 🔥</h2>
            <p>Current Streak</p>
          </div>

        </div>

        {/* Activity Calendar */}
        <div className="activity-section">
          <h2>Activity Overview</h2>
          <p className="activity-subtitle">
            Your completed tasks throughout the year
          </p>

          <div className="calendar-wrapper">
            <div className="weekday-labels">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            <div className="activity-grid">
              {calendarDates.map((day, index) => (
                <div
                  key={index}
                  className={`activity-box ${getActivityLevel(day.count)}`}
                  title={`${day.count} completed on ${day.date}`}
                />
              ))}
            </div>
          </div>

          <div className="calendar-legend">
            <span>Less</span>
            <div className="activity-box level-0"></div>
            <div className="activity-box level-1"></div>
            <div className="activity-box level-2"></div>
            <div className="activity-box level-3"></div>
            <span>More</span>
          </div>
        </div>

        {/* Add Todo */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button onClick={addTodo}>Add Task</button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (
            todos.map((todo) => (
              <div className="todo-item" key={todo.id}>
                <span
                  className={todo.completed ? 'completed' : ''}
                  onClick={() => toggleTodo(todo)}
                >
                  {todo.title}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default App