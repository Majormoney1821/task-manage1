import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [project, setProject] = useState('')
  const [category, setCategory] = useState('Other')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedProject = project.trim()

    if (!trimmedTitle) return

    onAddTask({
      title: trimmedTitle,
      project: trimmedProject || 'General',
      category,
      priority,
      dueDate,
    })

    setTitle('')
    setProject('')
    setCategory('Other')
    setPriority('medium')
    setDueDate('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="task-title"
          className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
        >
          Task title
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What do you need to do?"
          required
          maxLength={120}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 shadow-inner shadow-slate-100 transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:shadow-sm focus:ring-4 focus:ring-blue-100"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <label
            htmlFor="task-project"
            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
          >
            Project
          </label>
          <input
            id="task-project"
            type="text"
            value={project}
            onChange={(event) => setProject(event.target.value)}
            placeholder="General"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="task-category"
            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
          >
            Category
          </label>
          <select
            id="task-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          >
            <option>Other</option>
            <option>Work</option>
            <option>Personal</option>
            <option>Study</option>
            <option>Health</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="task-priority"
            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
          >
            Priority
          </label>
          <select
            id="task-priority"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="task-due-date"
            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
          >
            Due date <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          Tasks are saved automatically in this browser.
        </p>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200/70 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:translate-y-0 sm:w-auto"
        >
          <span className="text-lg leading-none">+</span>
          Add task
        </button>
      </div>
    </form>
  )
}

export default TaskForm
