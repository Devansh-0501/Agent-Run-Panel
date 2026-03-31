import TaskCard from './TaskCard'

export default function ParallelGroup({ tasks, thoughtsByTask }) {
  return (
    <section className="rounded-xl border border-dashed border-blue-300 bg-blue-50/40 p-3">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-blue-700">
        Parallel execution
      </p>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} thoughts={thoughtsByTask[task.id] || []} />
        ))}
      </div>
    </section>
  )
}
