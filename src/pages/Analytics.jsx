import { useState } from 'react'

function Analytics({ tasks }) {
  const [selectedProject, setSelectedProject] = useState('all')
  const [today] = useState(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
  })

  const projectNames = [
    ...new Set(tasks.map((task) => task.project?.trim() || 'General')),
  ].sort((a, b) => a.localeCompare(b))

  const visibleTasks =
    selectedProject === 'all'
      ? tasks
      : tasks.filter(
          (task) => (task.project?.trim() || 'General') === selectedProject,
        )

  const total = visibleTasks.length
  const completed = visibleTasks.filter((task) => task.completed).length
  const pending = total - completed

  const overdue = visibleTasks.filter((task) => {
    if (task.completed || !task.dueDate) return false
    return new Date(`${task.dueDate}T00:00:00`) < today
  }).length

  const priorities = [
    { name: 'high', bar: 'bg-gradient-to-r from-rose-500 to-red-400' },
    { name: 'medium', bar: 'bg-gradient-to-r from-amber-400 to-orange-300' },
    { name: 'low', bar: 'bg-gradient-to-r from-blue-500 to-indigo-400' },
  ]

  const priorityCounts = priorities.map((priority) => ({
    name: priority.name,
    bar: priority.bar,
    count: visibleTasks.filter(
      (task) => (task.priority || 'medium') === priority.name,
    ).length,
  }))

  const categories = [
    { name: 'Work', bar: 'bg-gradient-to-r from-blue-500 to-indigo-400' },
    {
      name: 'Personal',
      bar: 'bg-gradient-to-r from-violet-500 to-fuchsia-400',
    },
    { name: 'Study', bar: 'bg-gradient-to-r from-cyan-500 to-teal-400' },
    { name: 'Health', bar: 'bg-gradient-to-r from-emerald-500 to-green-400' },
    { name: 'Other', bar: 'bg-gradient-to-r from-slate-500 to-slate-400' },
  ]

  const categoryCounts = categories.map((category) => ({
    name: category.name,
    bar: category.bar,
    count: visibleTasks.filter(
      (task) => (task.category || 'Other') === category.name,
    ).length,
  }))

  const stats = [
    {
      label: 'Total tasks',
      value: total,
      color: 'text-slate-950',
      surface: 'from-white to-slate-50',
      accent: 'bg-slate-900',
    },
    {
      label: 'Completed',
      value: completed,
      color: 'text-emerald-700',
      surface: 'from-white to-emerald-50',
      accent: 'bg-emerald-500',
    },
    {
      label: 'Pending',
      value: pending,
      color: 'text-amber-700',
      surface: 'from-white to-amber-50',
      accent: 'bg-amber-500',
    },
    {
      label: 'Overdue',
      value: overdue,
      color: 'text-rose-700',
      surface: 'from-white to-rose-50',
      accent: 'bg-rose-500',
    },
  ]

  function renderBreakdown(items, label) {
    if (total === 0) {
      return (
        <p className="mt-5 rounded-xl bg-slate-50 px-4 py-5 text-sm text-slate-500">
          No tasks for this project yet.
        </p>
      )
    }

    return (
      <div className="mt-5 space-y-5">
        {items.map((item, index) => {
          const percentage = Math.round((item.count / total) * 100)

          return (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-semibold capitalize text-slate-700">
                  {item.name}
                </span>
                <span className="text-slate-500">
                  {item.count}
                  <span className="ml-2 text-xs text-slate-400">
                    {percentage}%
                  </span>
                </span>
              </div>

              <div
                className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label={`${item.name} ${label}`}
                aria-valuenow={percentage}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  className={`h-full rounded-full transition-all duration-700 motion-reduce:transition-none ${item.bar}`}
                  style={{
                    width: `${percentage}%`,
                    transitionDelay: `${index * 70}ms`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <>
      <style>{`
        @keyframes analytics-fade-up {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .analytics-entrance {
          animation: analytics-fade-up 450ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .analytics-entrance {
            animation: none !important;
          }
        }
      `}</style>

      <section className="mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <header
          className="analytics-entrance relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-sm sm:p-8"
          style={{ animationDelay: '30ms' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl"
          />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Your progress
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Analytics
            </h2>
            <p className="mt-2 max-w-xl text-slate-600">
              A quick overview of your tasks and priorities.
            </p>
          </div>
        </header>

        <div
          className="analytics-entrance mb-6 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          style={{ animationDelay: '100ms' }}
        >
          <label
            htmlFor="analytics-project"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Show project
          </label>
          <select
            id="analytics-project"
            value={selectedProject}
            onChange={(event) => setSelectedProject(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none"
          >
            <option value="all">All projects</option>
            {projectNames.map((projectName) => (
              <option key={projectName} value={projectName}>
                {projectName}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <article
              key={stat.label}
              className={`analytics-entrance group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br ${stat.surface} p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none`}
              style={{ animationDelay: `${150 + index * 70}ms` }}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 ${stat.accent}`}
              />
              <p className="text-sm font-medium text-slate-500">
                {stat.label}
              </p>
              <p
                className={`mt-2 text-4xl font-bold tracking-tight ${stat.color}`}
              >
                {stat.value}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section
            className="analytics-entrance rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7"
            style={{ animationDelay: '450ms' }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600">
                At a glance
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                Tasks by priority
              </h3>
            </div>
            {renderBreakdown(priorityCounts, 'priority tasks')}
          </section>

          <section
            className="analytics-entrance rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7"
            style={{ animationDelay: '520ms' }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
                Where work happens
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                Tasks by category
              </h3>
            </div>
            {renderBreakdown(categoryCounts, 'category tasks')}
          </section>
        </div>
      </section>
    </>
  )
}

export default Analytics