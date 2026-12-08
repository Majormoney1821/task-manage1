import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Board from './pages/Board'
import Calendar from './pages/Calendar'
import Dashboard from './pages/Dashboard'
import MapDemo from './pages/MapDemo'
import Analytics from './pages/Analytics'
import Projects from './pages/Projects'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('task-manager-tasks')
      const parsedTasks = savedTasks ? JSON.parse(savedTasks) : []
      return Array.isArray(parsedTasks) ? parsedTasks : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('task-manager-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(taskDetails) {
    const newTask = {
      id: crypto.randomUUID(),
      title: taskDetails.title,
      project: taskDetails.project,
      category: taskDetails.category,
      priority: taskDetails.priority,
      dueDate: taskDetails.dueDate,
      completed: false,
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  function toggleComplete(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  function updateTask(taskId, updatedDetails) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedDetails } : task,
      ),
    )
  }

  function clearCompletedTasks() {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => !task.completed),
    )
  }

  return (
    <>
      <style>{`
        @keyframes page-fade-rise {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .page-transition {
          animation: page-fade-rise 300ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .page-transition {
            animation: none !important;
          }
        }
      `}</style>

      <div className="min-h-screen bg-transparent md:flex">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />

        <main className="min-w-0 flex-1 text-slate-800">
          <div key={currentPage} className="page-transition">
            {currentPage === 'dashboard' && (
              <Dashboard
                tasks={tasks}
                onAddTask={addTask}
                onToggleComplete={toggleComplete}
                onDeleteTask={deleteTask}
                onUpdateTask={updateTask}
                onClearCompleted={clearCompletedTasks}
              />
            )}

            {currentPage === 'board' && (
              <Board
                tasks={tasks}
                onToggleComplete={toggleComplete}
                onDeleteTask={deleteTask}
                onUpdateTask={updateTask}
              />
            )}

            {currentPage === 'calendar' && (
              <Calendar
                tasks={tasks}
                onToggleComplete={toggleComplete}
                onDeleteTask={deleteTask}
                onUpdateTask={updateTask}
              />
            )}

            {currentPage === 'analytics' && <Analytics tasks={tasks} />}

            {currentPage === 'projects' && (
              <Projects
                tasks={tasks}
                onToggleComplete={toggleComplete}
                onDeleteTask={deleteTask}
                onUpdateTask={updateTask}
              />
            )}

            {currentPage === 'map' && <MapDemo />}
          </div>
        </main>
      </div>
    </>
  )
}

export default App