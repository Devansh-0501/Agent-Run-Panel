export default function ThoughtsPanel({ thoughts }) {
  const globalThoughts = thoughts.filter((t) => !t.taskId)
  if (globalThoughts.length === 0) return null

  return (
    <details className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <summary className="cursor-pointer text-sm font-medium text-slate-700">
        Agent thoughts (coordinator/system)
      </summary>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        {globalThoughts.map((thought) => (
          <li key={thought.id} className="rounded-md bg-slate-50 p-2">
            {thought.content}
          </li>
        ))}
      </ul>
    </details>
  )
}
