import { useState } from 'react'
import TaskCard from '../components/TaskCard'

function Projects({ tasks, onToggleComplete, onDeleteTask, onUpdateTask }) {
  const [selectedProject, setSelectedProject] = useState(null)

  const groupedTasks = tasks.reduce((groups, task) => {
    const projectName = task.project?.trim() || 'General'

    if (!groups[projectName]) {
      groups[projectName] = []
    }

    groups[projectName].push(task)
    return groups
  }, {})

  const projectNames = Object.keys(groupedTasks).sort((a, b) =>
    a.localeCompare(b),
  )

  const visibleProjects = selectedProject
    ? projectNames.filter((projectName) => projectName === selectedProject)
    : projectNames

  return (
    <>
      <style>{`
        @keyframes projects-fade-up {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .projects-entrance {
          animation: projects-fade-up 450ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .projects-entrance {
            animation: none !important;
          }
        }
      `}</style>

      <section className="mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <header
          className="projects-entrance relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-sm sm:p-8"
          style={{ animationDelay: '30ms' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl"
          />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Organize your work
            </p>

            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Projects
                </h2>
                <p className="mt-2 text-slate-600">
                  See tasks grouped by the project they belong to.
                </p>
              </div>

              {selectedProject && (
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="self-start rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:self-auto motion-reduce:transition-none"
                >
                  ← Show all projects
                </button>
              )}
            </div>
          </div>
        </header>

        {projectNames.length === 0 ? (
          <div
            className="projects-entrance rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm"
            style={{ animationDelay: '100ms' }}
          >
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
              ▧
            </span>
            <h3 className="mt-4 font-semibold text-slate-800">
              Your projects will appear here
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-500">
              Add a task and give it a project name to start organizing your
              work.
            </p>
          </div>
        ) : (
          <>
            {!selectedProject && (
              <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {projectNames.map((projectName, index) => {
                  const projectTasks = groupedTasks[projectName]
                  const completedCount = projectTasks.filter(
                    (task) => task.completed,
                  ).length
                  const progress = Math.round(
                    (completedCount / projectTasks.length) * 100,
                  )

                  return (
                    <button
                      key={projectName}
                      type="button"
                      onClick={() => setSelectedProject(projectName)}
                      className="projects-entrance group rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:p-6 motion-reduce:transform-none motion-reduce:transition-none"
                      style={{ animationDelay: `${100 + index * 65}ms` }}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-600">
                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                        Project
                      </span>

                      <span className="mt-2 flex items-center justify-between gap-3">
                        <span className="min-w-0 truncate text-lg font-semibold tracking-tight text-slate-900">
                          {projectName}
                        </span>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-50 text-slate-400 transition group-hover:bg-blue-50 group-hover:text-blue-600 motion-reduce:transition-none">
                          →
                        </span>
                      </span>

                      <span className="mt-5 flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-slate-600">
                          {projectTasks.length}{' '}
                          {projectTasks.length === 1 ? 'task' : 'tasks'}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {progress}% complete
                        </span>
                      </span>

                      <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 transition-all duration-500 motion-reduce:transition-none"
                          style={{ width: `${progress}%` }}
                        />
                      </span>

                      <span className="mt-3 block text-xs text-slate-500">
                        {completedCount} of {projectTasks.length} tasks finished
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            <div className="space-y-8">
              {visibleProjects.map((projectName, index) => {
                const projectTasks = groupedTasks[projectName]
                const completedCount = projectTasks.filter(
                  (task) => task.completed,
                ).length
                const progress = Math.round(
                  (completedCount / projectTasks.length) * 100,
                )

                return (
                  <section
                    key={projectName}
                    aria-label={`${projectName} project`}
                    className="projects-entrance"
                    style={{ animationDelay: `${100 + index * 80}ms` }}
                  >
                    <div className="mb-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600">
                          Project
                        </p>
                        <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                          {projectName}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {completedCount} of {projectTasks.length} tasks
                          completed
                        </p>
                      </div>

                      <div className="mt-4 sm:mt-0 sm:w-48">
                        <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500">
                          <span>Progress</span>
                          <span>{progress}%</span>
                        </div>
                        <div
                          className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                          role="progressbar"
                          aria-label={`${projectName} completion`}
                          aria-valuenow={progress}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500 transition-all duration-500 motion-reduce:transition-none"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {projectTasks.map((task, taskIndex) => (
                        <div
                          key={task.id}
                          className="projects-entrance"
                          style={{
                            animationDelay: `${180 + taskIndex * 45}ms`,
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
                  </section>
                )
              })}
            </div>
          </>
        )}
      </section>
    </>
  )
}

export default Projects