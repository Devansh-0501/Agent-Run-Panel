function randomDelay(min = 500, max = 1200) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function startMockStream(events, onEvent, onDone) {
  let isStopped = false
  const timeoutIds = []
  let elapsed = 0

  events.forEach((event) => {
    elapsed += randomDelay()
    const timeoutId = setTimeout(() => {
      if (isStopped) return
      onEvent(event)
    }, elapsed)
    timeoutIds.push(timeoutId)
  })

  const doneTimeoutId = setTimeout(() => {
    if (isStopped) return
    onDone?.()
  }, elapsed + 10)
  timeoutIds.push(doneTimeoutId)

  return () => {
    isStopped = true
    timeoutIds.forEach((id) => clearTimeout(id))
  }
}
