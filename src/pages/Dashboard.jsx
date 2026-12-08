import { useState } from 'react'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'

function Dashboard({
  tasks,
  onAddTask,
  onToggleComplete,
  onDeleteTask,
  onUpdateTask,
  onClearCompleted,
}) {
  const [filter, setFilter] = useState('all')
  const [searchText, setSearchText] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [now] = useState(() => new Date())
  const [today] = useState(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
  })

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  function isTaskOverdue(task) {
    if (task.completed || !task.dueDate) return false

    const dueDate = new Date(`${task.dueDate}T00:00:00`)
    return dueDate < today
  }

  const categories = ['all', 'Work', 'Personal', 'Study', 'Health', 'Other']

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filter === 'active'
        ? !task.completed
        : filter === 'completed'
          ? task.completed
          : filter === 'overdue'
            ? isTaskOverdue(task)
            : true

    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())

    const matchesCategory =
      categoryFilter === 'all' ||
      (task.category || 'Other') === categoryFilter

    return matchesStatus && matchesSearch && matchesCategory
  })

  const priorityOrder = { high: 1, medium: 2, low: 3 }

  const sortedTasks = [...filteredTasks].sort((taskA, taskB) => {
    if (sortBy === 'priority') {
      return (
        (priorityOrder[taskA.priority] || 2) -
        (priorityOrder[taskB.priority] || 2)
      )
    }

    if (sortBy === 'dueDate') {
      if (!taskA.dueDate) return 1
      if (!taskB.dueDate) return -1
      return taskA.dueDate.localeCompare(taskB.dueDate)
    }

    return 0
  })

  const filters = ['all', 'active', 'completed', 'overdue']
  const currentHour = now.getHours()

  const timeGreeting =
    currentHour < 12
      ? 'Good morning'
      : currentHour < 18
        ? 'Good afternoon'
        : 'Good evening'

  function handleClearCompleted() {
    if (completedCount === 0) return

    const confirmed = window.confirm(
      `Clear all ${completedCount} completed tasks?`,
    )

    if (confirmed) {
      onClearCompleted()
    }
  }

  return (
    <>
      <style>{`
        @keyframes dashboard-rise-in {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dashboard-entrance {
          animation: dashboard-rise-in 550ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .dashboard-entrance {
            animation: none !important;
          }
        }
      `}</style>

      <section className="mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <header
          className="dashboard-entrance relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-sm sm:p-8"
          style={{ animationDelay: '30ms' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl"
          />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                Your workspace
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {timeGreeting}, Jeremiah
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Keep your priorities clear and make steady progress.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-sm sm:self-auto">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-lg"
              >
                📅
              </span>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Today
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  {now.toLocaleDateString(undefined, {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <article
            className="dashboard-entrance group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-300/40 motion-reduce:transform-none motion-reduce:transition-none"
            style={{ animationDelay: '100ms' }}
          >
            <p className="text-sm font-medium text-slate-500">Total tasks</p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
              {tasks.length}
            </p>
          </article>

          <article
            className="dashboard-entrance rounded-2xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-100 motion-reduce:transform-none motion-reduce:transition-none"
            style={{ animationDelay: '170ms' }}
          >
            <p className="text-sm font-medium text-emerald-800/70">
              Completed
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-emerald-700">
              {completedCount}
            </p>
          </article>

          <article
            className="dashboard-entrance rounded-2xl border border-amber-100 bg-gradient-to-br from-white to-amber-50 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-100 motion-reduce:transform-none motion-reduce:transition-none"
            style={{ animationDelay: '240ms' }}
          >
            <p className="text-sm font-medium text-amber-800/70">Pending</p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-amber-700">
              {pendingCount}
            </p>
          </article>
        </div>

        <div
          className="dashboard-entrance mt-8 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/60 sm:p-7"
          style={{ animationDelay: '300ms' }}
        >
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              Capture it
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
              Add a task
            </h3>
          </div>

          <TaskForm onAddTask={onAddTask} />
        </div>

        <div
          className="dashboard-entrance mt-10"
          style={{ animationDelay: '360ms' }}
        >
          <div className="mb-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-slate-900">
                  Your tasks
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {sortedTasks.length}{' '}
                  {sortedTasks.length === 1 ? 'task' : 'tasks'} shown
                </p>
              </div>

              <button
                type="button"
                onClick={handleClearCompleted}
                disabled={completedCount === 0}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent motion-reduce:transition-none"
              >
                Clear completed ({completedCount})
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200/80 bg-white/80 p-3 shadow-sm sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:p-4">
              <label className="sr-only" htmlFor="task-search">
                Search tasks
              </label>
              <input
                id="task-search"
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search tasks..."
                className="col-span-2 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:col-span-1 sm:max-w-xs motion-reduce:transition-none"
              />

              <label className="sr-only" htmlFor="task-sort">
                Sort tasks
              </label>
              <select
                id="task-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-auto sm:px-4 motion-reduce:transition-none"
              >
                <option value="newest">Default order</option>
                <option value="priority">Priority: high to low</option>
                <option value="dueDate">Due date: soonest first</option>
              </select>

              <label className="sr-only" htmlFor="task-category-filter">
                Filter by category
              </label>
              <select
                id="task-category-filter"
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-auto sm:px-4 motion-reduce:transition-none"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All categories' : category}
                  </option>
                ))}
              </select>
            </div>

            <div
              className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap"
              aria-label="Filter tasks by status"
            >
              {filters.map((filterName) => (
                <button
                  key={filterName}
                  type="button"
                  onClick={() => setFilter(filterName)}
                  aria-pressed={filter === filterName}
                  className={`min-w-0 rounded-xl px-1.5 py-2 text-[11px] font-semibold capitalize transition sm:px-4 sm:text-sm motion-reduce:transition-none ${
                    filter === filterName
                      ? 'bg-slate-900 text-white shadow-md shadow-slate-300'
                      : 'border border-slate-200 bg-white text-slate-600 shadow-sm hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {filterName === 'completed' ? (
                    <>
                      <span className="sm:hidden">Done</span>
                      <span className="hidden sm:inline">Completed</span>
                    </>
                  ) : (
                    filterName
                  )}
                </button>
              ))}
            </div>
          </div>

          {sortedTasks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center shadow-sm">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-2xl font-light text-blue-600">
                {tasks.length === 0 ? '+' : '⌕'}
              </span>
              <h4 className="mt-4 font-semibold text-slate-800">
                {tasks.length === 0 ? 'Your list is ready' : 'No matching tasks'}
              </h4>
              <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-500">
                {tasks.length === 0
                  ? 'Add your first task above and start building momentum.'
                  : 'Try changing your search or filters to find what you need.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedTasks.map((task, index) => (
                <div
                  key={task.id}
                  className="dashboard-entrance"
                  style={{ animationDelay: `${Math.min(index * 45, 400)}ms` }}
                >
                  <TaskCard
                    task={task}
                    onToggleComplete={onToggleComplete}
                    onDeleteTask={onDeleteTask}
                    onUpdateTask={onUpdateTask}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Dashboard