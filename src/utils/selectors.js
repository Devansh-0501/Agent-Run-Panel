export function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function getVisibleTasks(tasksById) {
  const tasks = Object.values(tasksById)
  const completed = new Set(
    tasks.filter((task) => task.status === 'complete').map((task) => task.id),
  )

  return tasks.filter((task) => task.dependsOn.every((dep) => completed.has(dep)))
}

export function groupTasksForLayout(tasks) {
  const groups = []
  let index = 0

  while (index < tasks.length) {
    const current = tasks[index]
    if (!current.parallelGroup) {
      groups.push({ type: 'single', tasks: [current] })
      index += 1
      continue
    }

    const sameGroup = []
    let inner = index
    while (
      inner < tasks.length &&
      tasks[inner].parallelGroup === current.parallelGroup
    ) {
      sameGroup.push(tasks[inner])
      inner += 1
    }
    groups.push({ type: 'parallel', groupId: current.parallelGroup, tasks: sameGroup })
    index = inner
  }

  return groups
}
