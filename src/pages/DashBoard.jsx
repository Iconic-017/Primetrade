import React, { useEffect, useState } from 'react'
import API from '../services/api'
import '../Dashboard.css'

export default function Dashboard() {
  const [profile, setProfile] = useState(null)
  const [tasks, setTasks] = useState([])
  const [q, setQ] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('all')

  const fetchProfile = async () => {
    try {
      const res = await API.get('/auth/me')
      setProfile(res.data)
    } catch (e) {
      console.error(e)
    }
  }

  const fetchTasks = async (search = q) => {
    try {
      setIsLoading(true)
      const res = await API.get('/tasks', { params: { q: search } })
      setTasks(res.data)
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
    fetchTasks()
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'completed') return task.completed
    if (activeFilter === 'pending') return !task.completed
    return true
  })

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <div className="user-avatar">
              {profile?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <h2 className="welcome-text">Welcome back, {profile?.name}!</h2>
              <div className="user-email">{profile?.email}</div>
            </div>
          </div>
          <button onClick={logout} className="logout-btn">
            <svg className="logout-icon" viewBox="0 0 24 24" fill="none">
              <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2"/>
              <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 12H9" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M9 5H7C6.46957 5 5.96086 5.21071 5.58579 5.58579C5.21071 5.96086 5 6.46957 5 7V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V7C19 6.46957 18.7893 5.96086 18.4142 5.58579C18.0391 5.21071 17.5304 5 17 5H15" stroke="currentColor" strokeWidth="2"/>
              <path d="M9 5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5C15 5.53043 14.7893 6.03914 14.4142 6.41421C14.0391 6.78929 13.5304 7 13 7H11C10.4696 7 9.96086 6.78929 9.58579 6.41421C9.21071 6.03914 9 5.53043 9 5Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M9 12H15" stroke="currentColor" strokeWidth="2"/>
              <path d="M9 16H15" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon completed">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 8V12L15 15" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="search-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none">
              <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && fetchTasks()}
              placeholder="Search tasks..."
              className="search-input"
            />
            <button onClick={() => fetchTasks()} className="search-btn">
              Search
            </button>
          </div>
        </div>

        <div className="filter-tabs">
          <button 
            className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Tasks
          </button>
          <button 
            className={`filter-tab ${activeFilter === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`filter-tab ${activeFilter === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Task Manager */}
      <TaskManager 
        tasks={filteredTasks} 
        setTasks={setTasks} 
        fetchTasks={fetchTasks}
        isLoading={isLoading}
      />
    </div>
  )
}

function TaskManager({ tasks, setTasks, fetchTasks, isLoading }) {
  const [title, setTitle] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  const onCreate = async () => {
    if (!title.trim()) return
    
    setIsCreating(true)
    try {
      await API.post('/tasks', { title: title.trim() })
      setTitle('')
      fetchTasks()
    } catch (e) {
      console.error(e)
    } finally {
      setIsCreating(false)
    }
  }

  const onToggle = async task => {
    try {
      await API.put(`/tasks/${task._id}`, { completed: !task.completed })
      fetchTasks()
    } catch (e) {
      console.error(e)
    }
  }

  const onDelete = async id => {
    try {
      await API.delete(`/tasks/${id}`)
      fetchTasks()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="task-manager">
      {/* Add Task Form */}
      <div className="add-task-card">
        <div className="add-task-header">
          <h3>Add New Task</h3>
          <div className="task-counter">{tasks.length} tasks</div>
        </div>
        <div className="add-task-form">
          <input 
            value={title} 
            onChange={e => setTitle(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && onCreate()}
            placeholder="What needs to be done?"
            className="task-input"
            disabled={isCreating}
          />
          <button 
            onClick={onCreate} 
            className={`create-btn ${isCreating ? 'loading' : ''}`}
            disabled={isCreating || !title.trim()}
          >
            {isCreating ? (
              <>
                <div className="btn-spinner"></div>
                Adding...
              </>
            ) : (
              <>
                <svg className="plus-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Add Task
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tasks List */}
      <div className="tasks-container">
        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M9 5H7C6.46957 5 5.96086 5.21071 5.58579 5.58579C5.21071 5.96086 5 6.46957 5 7V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V7C19 6.46957 18.7893 5.96086 18.4142 5.58579C18.0391 5.21071 17.5304 5 17 5H15" stroke="currentColor" strokeWidth="2"/>
                <path d="M9 5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5C15 5.53043 14.7893 6.03914 14.4142 6.41421C14.0391 6.78929 13.5304 7 13 7H11C10.4696 7 9.96086 6.78929 9.58579 6.41421C9.21071 6.03914 9 5.53043 9 5Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3>No tasks found</h3>
            <p>Add a new task to get started!</p>
          </div>
        ) : (
          <div className="tasks-list">
            {tasks.map((task, index) => (
              <TaskItem 
                key={task._id} 
                task={task} 
                onToggle={onToggle}
                onDelete={onDelete}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function TaskItem({ task, onToggle, onDelete, index }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    await onDelete(task._id)
  }

  return (
    <div 
      className={`task-item ${task.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="task-content">
        <label className="checkbox-container">
          <input 
            type="checkbox" 
            checked={task.completed} 
            onChange={() => onToggle(task)}
            className="task-checkbox"
          />
          <span className="checkmark"></span>
        </label>
        <div className="task-details">
          <div className="task-title">{task.title}</div>
          <div className="task-meta">
            {task.completed ? (
              <span className="status-badge completed">Completed</span>
            ) : (
              <span className="status-badge pending">Pending</span>
            )}
          </div>
        </div>
      </div>
      <button 
        onClick={handleDelete}
        className="delete-btn"
        disabled={isDeleting}
      >
        {isDeleting ? (
          <div className="delete-spinner"></div>
        ) : (
          <svg className="delete-icon" viewBox="0 0 24 24" fill="none">
            <path d="M19 7L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 7M10 11V17M14 11V17M15 7V4C15 3.44772 14.5523 3 14 3H10C9.44772 3 9 3.44772 9 4V7M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  )
}