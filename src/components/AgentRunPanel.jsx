import EmptyState from './EmptyState'
import FinalOutput from './FinalOutput'
import RunHeader from './RunHeader'
import TaskList from './TaskList'
import ThoughtsPanel from './ThoughtsPanel'
import { useMockRun } from '../hooks/useMockRun'

export default function AgentRunPanel() {
  const { state, elapsedMs, fixtureName, setFixtureName, startRun, stopRun, reset } =
    useMockRun()

  const run = state.run
  const isRunning = run?.status === 'running'

  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm font-medium text-slate-700" htmlFor="fixture-select">
            Fixture
          </label>
          <select
            id="fixture-select"
            value={fixtureName}
            onChange={(e) => setFixtureName(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm"
            disabled={isRunning}
          >
            <option value="success">Success Flow</option>
            <option value="error">Error Flow</option>
          </select>
          <button
            type="button"
            onClick={startRun}
            disabled={isRunning}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            Start Run
          </button>
          <button
            type="button"
            onClick={stopRun}
            disabled={!isRunning}
            className="rounded-md bg-amber-500 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Stop
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Clear
          </button>
        </div>
      </div>

      {!run ? (
        <EmptyState />
      ) : (
        <>
          <RunHeader run={run} elapsedMs={elapsedMs} />
          <ThoughtsPanel thoughts={state.thoughts} />
          <TaskList tasksById={state.tasks} thoughts={state.thoughts} />
          <FinalOutput output={run.output} />
        </>
      )}
    </section>
  )
}
