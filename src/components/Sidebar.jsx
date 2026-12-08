import { useState } from 'react'

function Sidebar({ currentPage, onPageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <path d="m3 13 8-10 1 7h9L12 21l-1-8H3Z" />
      ),
    },
    {
      id: 'board',
      label: 'Board',
      icon: (
        <>
          <rect x="3" y="4" width="8" height="16" rx="2" />
          <rect x="13" y="4" width="8" height="10" rx="2" />
          <rect x="13" y="16" width="8" height="4" rx="2" />
        </>
      ),
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </>
      ),
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: (
        <>
          <path d="M4 19V5M4 19h17" />
          <path d="m7 15 4-4 3 2 5-6" />
        </>
      ),
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: (
        <>
          <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
          <path d="M3 10h18" />
        </>
      ),
    },
    {
      id: 'map',
      label: 'Map Demo',
      icon: (
        <>
          <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <path d="M9 3v15M15 6v15" />
        </>
      ),
    },
  ]

  function selectPage(pageId) {
    onPageChange(pageId)
    setMenuOpen(false)
  }

  return (
    <aside className="relative z-30 w-full flex-shrink-0 border-b border-white/5 bg-gradient-to-b from-slate-950 to-slate-900 p-4 text-white shadow-xl shadow-slate-950/10 md:sticky md:top-0 md:h-screen md:w-64 md:self-start md:border-b-0 md:border-r md:border-slate-800 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => selectPage('dashboard')}
          className="inline-flex items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-black shadow-lg shadow-blue-950/50 ring-1 ring-white/15">
            T
          </span>

          <span>
            <span className="block text-xl font-bold tracking-tight">
              TaskFlow
            </span>
            <span className="block text-xs text-slate-400">
              Personal workspace
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-700 text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {menuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <p className="mb-3 mt-8 hidden px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 md:block">
        Workspace
      </p>

      <nav
        id="primary-navigation"
        aria-label="Main navigation"
        className={`${
          menuOpen
            ? 'absolute inset-x-0 top-full z-50 grid grid-cols-2 gap-2 border-t border-slate-800 bg-slate-950 p-4 shadow-xl'
            : 'hidden'
        } md:static md:mt-0 md:flex md:grid-cols-1 md:flex-col md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
      >
        {links.map((link) => {
          const isCurrentPage = currentPage === link.id

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => selectPage(link.id)}
              aria-current={isCurrentPage ? 'page' : undefined}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 md:px-4 md:py-3 ${
                isCurrentPage
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-950/30'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-5 w-5 flex-shrink-0 ${
                  isCurrentPage
                    ? 'text-blue-100'
                    : 'text-slate-400 group-hover:text-blue-300'
                }`}
              >
                {link.icon}
              </svg>

              <span>{link.label}</span>

              {isCurrentPage && (
                <span
                  aria-hidden="true"
                  className="ml-auto h-1.5 w-1.5 rounded-full bg-white"
                />
              )}
            </button>
          )
        })}
      </nav>

      <div className="mt-8 hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:block">
        <p className="text-sm font-semibold text-white">Small steps add up</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Keep your tasks organized and celebrate the progress you make.
        </p>
      </div>
    </aside>
  )
}

export default Sidebar