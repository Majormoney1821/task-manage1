import { tasks } from '../data/tasks'

function MapDemo() {
  return (
    <section className="mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
      <header className="mb-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">LEARNING PAGE</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          How JavaScript map() works
        </h2>
        <p className="mt-2 text-slate-600">
          The task data is stored in a separate file. We use map() to turn each
          task into a task card.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {tasks.map((task) => (
          <article
            key={task.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Task {task.id}
            </p>
            <h3 className="mt-2 font-semibold text-slate-900">{task.title}</h3>
            <p className="mt-2 text-sm text-slate-500">
              Status: {task.completed ? 'Completed' : 'Pending'}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 shadow-lg shadow-slate-900/10">
        <div className="border-b border-slate-700 bg-slate-800 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
          The map pattern
        </div>
        <pre className="overflow-x-auto bg-slate-950 p-5 text-sm leading-7 text-blue-100">
        <code>{`tasks.map((task) => (
  <article key={task.id}>
    <h3>{task.title}</h3>
    <p>{task.completed ? 'Completed' : 'Pending'}</p>
  </article>
))`}</code>
        </pre>
      </div>
    </section>
  )
}

export default MapDemo
