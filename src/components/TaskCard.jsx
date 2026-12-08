import { useState } from 'react'

function TaskCard({ task, onToggleComplete, onDeleteTask, onUpdateTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [project, setProject] = useState(task.project || 'General')
  const [category, setCategory] = useState(task.category || 'Other')
  const [priority, setPriority] = useState(task.priority || 'medium')
  const [dueDate, setDueDate] = useState(task.dueDate || '')
  const [today] = useState(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
  })

  const priorityStyles = {
    low: 'bg-slate-100 text-slate-600',
    medium: 'bg-amber-100 text-amber-700',
    high: 'bg-red-100 text-red-700',
  }

  const priorityBorderStyles = {
    low: 'border-l-slate-300',
    medium: 'border-l-amber-400',
    high: 'border-l-red-500',
  }

  function handleSave() {
    const trimmedTitle = title.trim()

    if (!trimmedTitle) return

    onUpdateTask(task.id, {
      title: trimmedTitle,
      project: project.trim() || 'General',
      category,
      priority,
      dueDate,
    })

    setIsEditing(false)
  }

  function handleCancel() {
    setTitle(task.title)
    setProject(task.project || 'General')
    setCategory(task.category || 'Other')
    setPriority(task.priority || 'medium')
    setDueDate(task.dueDate || '')
    setIsEditing(false)
  }

  const taskDueDate = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`)
    : null

  const isOverdue =
    !task.completed && taskDueDate !== null && taskDueDate < today

  const formattedDueDate = taskDueDate
    ? taskDueDate.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null

  if (isEditing) {
    return (
      <article className="space-y-5 rounded-3xl border border-blue-200 bg-white p-5 shadow-xl shadow-blue-950/5 ring-4 ring-blue-50 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`edit-title-${task.id}`}
              className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Task title
            </label>
            <input
              id={`edit-title-${task.id}`}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              maxLength={120}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor={`edit-project-${task.id}`}
              className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Project
            </label>
            <input
              id={`edit-project-${task.id}`}
              value={project}
              onChange={(event) => setProject(event.target.value)}
              placeholder="General"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor={`edit-category-${task.id}`}
              className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Category
            </label>
            <select
              id={`edit-category-${task.id}`}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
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
              htmlFor={`edit-priority-${task.id}`}
              className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Priority
            </label>
            <select
              id={`edit-priority-${task.id}`}
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`edit-due-date-${task.id}`}
              className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Due date
            </label>
            <input
              id={`edit-due-date-${task.id}`}
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Save changes
          </button>
        </div>
      </article>
    )
  }

  const priorityLabel = task.priority || 'medium'
  const categoryLabel = task.category || 'Other'
  const projectLabel = task.project || 'General'

  return (
    <article
      className={`group flex flex-col gap-4 rounded-2xl border border-l-4 border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/60 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-300/40 sm:flex-row sm:items-center sm:gap-4 sm:p-5 ${
        priorityBorderStyles[priorityLabel] || priorityBorderStyles.medium
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        aria-label={`Mark ${task.title} as ${
          task.completed ? 'pending' : 'completed'
        }`}
        className="h-5 w-5 shrink-0 cursor-pointer accent-blue-600"
      />

      <div className="min-w-0 flex-1">
        <h3
          className={`font-semibold tracking-tight ${
            task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}
        >
          {task.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
            {projectLabel}
          </span>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
            {categoryLabel}
          </span>

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
              priorityStyles[priorityLabel] || priorityStyles.medium
            }`}
          >
            {priorityLabel} priority
          </span>

          {formattedDueDate && (
            <span
              className={`text-sm ${
                isOverdue ? 'font-semibold text-red-600' : 'text-slate-500'
              }`}
            >
              {isOverdue ? 'Overdue · ' : 'Due '}
              {formattedDueDate}
            </span>
          )}

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              task.completed
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {task.completed ? 'Completed' : 'Pending'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          aria-label={`Edit ${task.title}`}
          className="rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDeleteTask(task.id)}
          aria-label={`Delete ${task.title}`}
          className="rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-500"
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default TaskCard