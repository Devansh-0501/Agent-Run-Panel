import { useMemo } from 'react'

const taskStatusClass = {
  running: 'border-blue-200 bg-blue-50/50',
  complete: 'border-green-200 bg-green-50/50',
  failed: 'border-red-200 bg-red-50/50',
  cancelled: 'border-amber-200 bg-amber-50/70',
  pending: 'border-slate-200 bg-slate-50',
}

function statusLabel(task) {
  if (task.status === 'cancelled' && task.reason === 'sufficient_data') {
    return 'Stopped early (sufficient data)'
  }
  return task.status
}

export default function TaskCard({ task, thoughts }) {
  const latestOutput = task.outputs[task.outputs.length - 1]
  const olderOutputs = useMemo(
    () => task.outputs.slice(0, Math.max(task.outputs.length - 1, 0)),
    [task.outputs],
  )

  return (
    <article
      className={`rounded-xl border p-4 shadow-sm transition-all duration-300 ${taskStatusClass[task.status] || taskStatusClass.pending}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">{task.label}</h4>
          <p className="mt-1 text-xs text-slate-600">Agent: {task.agent}</p>
        </div>
        <span className="rounded-full bg-white px-2 py-1 text-xs font-medium text-slate-700">
          {statusLabel(task)}
        </span>
      </div>

      {task.retries > 0 ? (
        <p className="mt-3 text-xs font-medium text-amber-700">
          Retry count: {task.retries}
        </p>
      ) : null}

      {task.error ? <p className="mt-3 text-xs text-red-600">Failure: {task.error}</p> : null}

      {task.history.length > 1 ? (
        <p className="mt-2 text-xs text-slate-500">
          Lifecycle: {task.history.map((item) => item.status).join(' -> ')}
        </p>
      ) : null}

      <div className="mt-3 space-y-2">
        <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Tool Calls
        </h5>
        {task.toolCalls.length === 0 ? (
          <p className="text-xs text-slate-500">No tool calls yet</p>
        ) : (
          task.toolCalls.map((call) => (
            <div key={call.callId} className="rounded-md bg-white p-2 text-xs text-slate-700">
              <p>
                <span className="font-semibold">{call.tool}</span> - {call.inputSummary}
              </p>
              <p className="mt-1 text-slate-600">
                {call.outputSummary || 'Waiting for result...'}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="mt-3">
        <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Output
        </h5>
        {latestOutput ? (
          <p className="mt-2 rounded-md bg-white p-2 text-sm text-slate-800">
            {latestOutput.text}
          </p>
        ) : (
          <p className="mt-2 text-xs text-slate-500">No outputs yet</p>
        )}
        {olderOutputs.length > 0 ? (
          <details className="mt-2">
            <summary className="cursor-pointer text-xs text-slate-600">
              Older outputs ({olderOutputs.length})
            </summary>
            <div className="mt-2 space-y-2">
              {olderOutputs.map((output) => (
                <p key={output.id} className="rounded-md bg-white p-2 text-xs text-slate-700">
                  {output.text}
                </p>
              ))}
            </div>
          </details>
        ) : null}
      </div>

      {thoughts.length > 0 ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-xs text-slate-500">Agent thoughts</summary>
          <ul className="mt-2 space-y-1 text-xs text-slate-600">
            {thoughts.map((thought) => (
              <li key={thought.id}>{thought.content}</li>
            ))}
          </ul>
        </details>
      ) : null}
    </article>
  )
}
