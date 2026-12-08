import { useState } from 'react'
import TaskCard from '../components/TaskCard'

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function Calendar({ tasks, onToggleComplete, onDeleteTask, onUpdateTask }) {
  const [today] = useState(() => new Date())
  const [monthOffset, setMonthOffset] = useState(0)
  const [selectedDay, setSelectedDay] = useState(() => getDateKey(new Date()))

  const displayedMonth = new Date(
    today.getFullYear(),
    today.getMonth() + monthOffset,
    1,
  )

  const year = displayedMonth.getFullYear()
  const month = displayedMonth.getMonth()
  const monthName = displayedMonth.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  })
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const calendarCells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const monthTasks = tasks
    .filter((task) => {
      if (!task.dueDate) return false

      const dueDate = new Date(`${task.dueDate}T00:00:00`)
      return dueDate.getFullYear() === year && dueDate.getMonth() === month
    })
    .sort((taskA, taskB) => taskA.dueDate.localeCompare(taskB.dueDate))

  const tasksByDay = monthTasks.reduce((groups, task) => {
    if (!groups[task.dueDate]) groups[task.dueDate] = []
    groups[task.dueDate].push(task)
    return groups
  }, {})

  const selectedDate = selectedDay
    ? new Date(`${selectedDay}T00:00:00`)
    : null
  const selectedTasks = selectedDay ? tasksByDay[selectedDay] || [] : []
  const selectedDateLabel = selectedDate
    ? selectedDate.toLocaleDateString(undefined, {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })
    : ''

  function changeMonth(amount) {
    const nextOffset = monthOffset + amount
    const nextMonth = new Date(
      today.getFullYear(),
      today.getMonth() + nextOffset,
      1,
    )
    setMonthOffset(nextOffset)
    setSelectedDay(getDateKey(nextMonth))
  }

  function goToToday() {
    setMonthOffset(0)
    setSelectedDay(getDateKey(today))
  }

  return (
    <>
      <style>{`
        @keyframes calendar-fade-up {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .calendar-entrance {
          animation: calendar-fade-up 450ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .calendar-entrance {
            animation: none !important;
          }
        }
      `}</style>

      <section className="mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
        <header
          className="calendar-entrance relative mb-8 flex flex-col gap-5 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-sm sm:flex-row sm:items-end sm:justify-between sm:p-8"
          style={{ animationDelay: '30ms' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl"
          />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Plan ahead
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Calendar
            </h2>
            <p className="mt-2 max-w-xl text-slate-600">
              See deadlines by month and select a day to manage its tasks.
            </p>
          </div>

          <div className="relative flex w-fit max-w-full items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm sm:gap-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-500 motion-reduce:transition-none"
              aria-label="Previous month"
            >
              ←
            </button>

            <h3 className="min-w-32 text-center text-sm font-semibold text-slate-900 sm:min-w-36 sm:text-base">
              {monthName}
            </h3>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-500 motion-reduce:transition-none"
              aria-label="Next month"
            >
              →
            </button>

            <span aria-hidden="true" className="mx-1 h-7 w-px bg-slate-200" />

            <button
              type="button"
              onClick={goToToday}
              className="shrink-0 rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-500 motion-reduce:transition-none"
            >
              Today
            </button>
          </div>
        </header>

        <section
          aria-label={`${monthName} calendar`}
          className="calendar-entrance overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5"
          style={{ animationDelay: '120ms' }}
        >
          <div className="grid grid-cols-7 border-b border-slate-100 pb-2">
            {weekDays.map((weekDay) => (
              <div
                key={weekDay}
                className="py-2 text-center text-[11px] font-bold uppercase tracking-wide text-slate-400 sm:text-xs"
              >
                <span className="sm:hidden">{weekDay.slice(0, 1)}</span>
                <span className="hidden sm:inline">{weekDay}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarCells.map((day, index) => {
              if (day === null) {
                return (
                  <div
                    key={`blank-${index}`}
                    aria-hidden="true"
                    className="min-h-20 border-b border-r border-slate-100 bg-slate-50/50 sm:min-h-28"
                  />
                )
              }

              const dayKey = getDateKey(new Date(year, month, day))
              const dayTasks = tasksByDay[dayKey] || []
              const isSelected = selectedDay === dayKey
              const isToday = getDateKey(today) === dayKey

              return (
                <button
                  key={dayKey}
                  type="button"
                  onClick={() => setSelectedDay(dayKey)}
                  aria-pressed={isSelected}
                  aria-label={`${dayKey}, ${dayTasks.length} ${
                    dayTasks.length === 1 ? 'task' : 'tasks'
                  }`}
                  className={`min-h-20 min-w-0 border-b border-r border-slate-100 p-1.5 text-left transition-colors sm:min-h-28 sm:p-2 motion-reduce:transition-none ${
                    isSelected
                      ? 'bg-blue-50 ring-2 ring-inset ring-blue-500'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition-transform sm:h-8 sm:w-8 sm:text-sm motion-reduce:transform-none ${
                      isToday
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
                        : isSelected
                          ? 'bg-blue-100 text-blue-800'
                          : 'text-slate-700'
                    }`}
                  >
                    {day}
                  </span>

                  <span className="mt-1 flex flex-col gap-1">
                    {dayTasks.slice(0, 2).map((task) => (
                      <span
                        key={task.id}
                        className={`block truncate rounded-md px-1.5 py-1 text-[9px] font-semibold sm:px-2 sm:text-[11px] ${
                          task.completed
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                        title={task.title}
                      >
                        <span className="hidden sm:inline">{task.title}</span>
                        <span className="sm:hidden">•</span>
                      </span>
                    ))}

                    {dayTasks.length > 0 && (
                      <span className="mt-0.5 text-[9px] font-semibold text-slate-500 sm:hidden">
                        {dayTasks.length}{' '}
                        {dayTasks.length === 1 ? 'task' : 'tasks'}
                      </span>
                    )}

                    {dayTasks.length > 2 && (
                      <span className="hidden px-1 text-[10px] font-medium text-slate-500 sm:block">
                        +{dayTasks.length - 2} more
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <section
          className="calendar-entrance mt-8"
          style={{ animationDelay: '200ms' }}
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                Selected day
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                {selectedDateLabel}
              </h3>
            </div>

            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 shadow-sm">
              {selectedTasks.length}{' '}
              {selectedTasks.length === 1 ? 'task' : 'tasks'}
            </span>
          </div>

          {selectedTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-6 text-sm text-slate-500">
              No tasks due on this day. Choose another date or add a due date to
              a task.
            </div>
          ) : (
            <div className="space-y-3">
              {selectedTasks.map((task, index) => (
                <div
                  key={task.id}
                  className="calendar-entrance"
                  style={{ animationDelay: `${250 + index * 50}ms` }}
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
      </section>
    </>
  )
}

export default Calendar