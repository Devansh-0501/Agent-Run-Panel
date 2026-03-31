import { formatDuration } from '../utils/selectors'

const statusStyles = {
  idle: 'bg-slate-100 text-slate-700',
  running: 'bg-blue-100 text-blue-700',
  complete: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
}

export default function RunHeader({ run, elapsedMs }) {
  if (!run) return null

  return (
    <header className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Agent Run</h2>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusStyles[run.status] || statusStyles.idle}`}
        >
          {run.status}
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-600">Query: {run.query}</p>
      <p className="mt-2 text-sm font-medium text-slate-800">
        Elapsed: {formatDuration(elapsedMs)}
      </p>
      {run.error ? <p className="mt-2 text-sm text-red-600">{run.error}</p> : null}
    </header>
  )
}
