import { useState } from 'react'
import TaskCard from '../components/TaskCard'

function Board({ tasks, onToggleComplete, onDeleteTask, onUpdateTask }) {
  const [categoryFilter, setCategoryFilter] = useState('all')

  const categories = ['all', 'Work', 'Personal', 'Study', 'Health', 'Other']

  const filteredTasks = tasks.filter(
    (task) =>
      categoryFilter === 'all' ||
      (task.category || 'Other') === categoryFilter,
  )

  const columns = [
    {
      id: 'active',
      title: 'Active',
      description: 'Tasks still in progress',
      tasks: filteredTasks.filter((task) => !task.completed),
      color: 'bg-blue-600',
      dot: 'bg-blue-500',
      surface: 'border-blue-100 bg-blue-50/70',
    },
    {
      id: 'completed',
      title: 'Completed',
      description: 'Tasks you have finished',
      tasks: filteredTasks.filter((task) => task.completed),
      color: 'bg-emerald-600',
      dot: 'bg-emerald-500',
      surface: 'border-emerald-100 bg-emerald-50/70',
    },
  ]

  return (
    <>
      <style>{`
        @keyframes board-fade-up {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .board-entrance {
          animation: board-fade-up 450ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .board-entrance {
            animation: none !important;
          }
        }
      `}</style>

      <section className="mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <header
          className="board-entrance relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-sm sm:p-8"
          style={{ animationDelay: '30ms' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl"
          />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Task organization
            </p>

            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Task Board
                </h2>
                <p className="mt-2 text-slate-600">
                  See what is in progress and what you have finished.
                </p>
              </div>

              <p className="inline-flex items-center self-start rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm sm:self-auto">
                {filteredTasks.length}{' '}
                {filteredTasks.length === 1 ? 'task' : 'tasks'} shown
              </p>
            </div>

            <div className="mt-5 max-w-xs">
              <label
                htmlFor="board-category-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Filter by category
              </label>
              <select
                id="board-category-filter"
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        <div className="grid items-start gap-5 xl:grid-cols-2">
          {columns.map((column, columnIndex) => (
            <section
              key={column.id}
              aria-labelledby={`${column.id}-heading`}
              className={`board-entrance rounded-3xl border p-4 shadow-sm sm:p-5 ${column.surface}`}
              style={{ animationDelay: `${120 + columnIndex * 100}ms` }}
            >
              <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm">
                <div>
                  <h3
                    id={`${column.id}-heading`}
                    className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${column.dot}`}
                    />
                    {column.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {column.description}
                  </p>
                </div>

                <span
                  className={`inline-flex min-w-10 items-center justify-center rounded-xl px-3 py-2 text-sm font-bold text-white shadow-sm ${column.color}`}
                >
                  {column.tasks.length}
                </span>
              </div>

              {column.tasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300/80 bg-white/80 px-5 py-8 text-center shadow-sm">
                  <span
                    aria-hidden="true"
                    className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-400 shadow-sm"
                  >
                    {column.id === 'active' ? '○' : '✓'}
                  </span>
                  <p className="font-medium text-slate-700">
                    No {column.title.toLowerCase()} tasks
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {categoryFilter === 'all'
                      ? column.id === 'active'
                        ? 'New tasks will show up here.'
                        : 'Completed tasks will show up here.'
                      : `No ${column.title.toLowerCase()} tasks in this category.`}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {column.tasks.map((task, taskIndex) => (
                    <div
                      key={task.id}
                      className="board-entrance transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                      style={{
                        animationDelay: `${200 + columnIndex * 100 + taskIndex * 45}ms`,
                      }}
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
            </section>
          ))}
        </div>
      </section>
    </>
  )
}

export default Board