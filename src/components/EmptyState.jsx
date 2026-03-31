export default function EmptyState() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">No active run</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
        Start a fixture to simulate live multi-agent coordination, task execution,
        retries, cancellations, and synthesized final output.
      </p>
    </section>
  )
}
