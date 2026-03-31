import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { startMockStream } from '../mock/emitter'
import { errorFlowEvents } from '../mock/fixtures/errorFlow'
import { successFlowEvents } from '../mock/fixtures/successFlow'
import { initialRunState, processEvent } from '../utils/eventProcessor'

export function useMockRun() {
  const [state, dispatch] = useReducer(processEvent, initialRunState)
  const [fixtureName, setFixtureName] = useState('success')
  const [now, setNow] = useState(0)
  const stopRef = useRef(null)

  useEffect(() => {
    if (state.run?.status !== 'running') return undefined

    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [state.run?.status])

  useEffect(() => () => stopRef.current?.(), [])

  const elapsedMs = useMemo(() => {
    if (!state.run) return 0
    if (state.run.status === 'running') {
      return now - state.run.startTime
    }
    return state.run.duration || 0
  }, [now, state.run])

  const currentEvents = fixtureName === 'success' ? successFlowEvents : errorFlowEvents

  const startRun = () => {
    stopRef.current?.()
    dispatch({ type: 'reset' })

    stopRef.current = startMockStream(currentEvents, dispatch, () => {
      stopRef.current = null
    })
  }

  const stopRun = () => {
    stopRef.current?.()
    stopRef.current = null
    if (state.run?.status === 'running') {
      dispatch({ type: 'run_error', message: 'Run stopped manually by user.' })
    }
  }

  const reset = () => {
    stopRef.current?.()
    stopRef.current = null
    dispatch({ type: 'reset' })
  }

  return {
    state,
    elapsedMs,
    fixtureName,
    setFixtureName,
    startRun,
    stopRun,
    reset,
  }
}
