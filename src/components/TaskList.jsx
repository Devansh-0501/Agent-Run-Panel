import ParallelGroup from './ParallelGroup'
import TaskCard from './TaskCard'
import { getVisibleTasks, groupTasksForLayout } from '../utils/selectors'

export default function TaskList({ tasksById, thoughts }) {
  const visibleTasks = getVisibleTasks(tasksById)
  const grouped = groupTasksForLayout(visibleTasks)

  const thoughtsByTask = thoughts.reduce((acc, thought) => {
    if (!thought.taskId) return acc
    acc[thought.taskId] = [...(acc[thought.taskId] || []), thought]
    return acc
  }, {})

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Tasks</h3>
      {visibleTasks.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600">
          Waiting for dependencies to complete before rendering tasks.
        </p>
      ) : (
        grouped.map((group, index) =>
          group.type === 'parallel' ? (
            <ParallelGroup
              key={`${group.groupId}-${index}`}
              tasks={group.tasks}
              thoughtsByTask={thoughtsByTask}
            />
          ) : (
            <TaskCard
              key={group.tasks[0].id}
              task={group.tasks[0]}
              thoughts={thoughtsByTask[group.tasks[0].id] || []}
            />
          ),
        )
      )}
    </section>
  )
}
