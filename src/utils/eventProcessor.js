export const initialRunState = {
  run: null,
  tasks: {},
  thoughts: [],
}

function upsertTask(tasks, taskId, updater) {
  const current = tasks[taskId] || {
    id: taskId,
    label: 'Unnamed task',
    agent: 'unknown',
    status: 'pending',
    parallelGroup: null,
    dependsOn: [],
    toolCalls: [],
    outputs: [],
    retries: 0,
    error: null,
    reason: null,
    history: [],
  }

  return {
    ...tasks,
    [taskId]: updater(current),
  }
}

export function processEvent(state, event) {
  switch (event.type) {
    case 'reset':
      return initialRunState
    case 'run_started':
      return {
        ...initialRunState,
        run: {
          runId: event.run_id,
          query: event.query,
          status: 'running',
          startTime: Date.now(),
          duration: 0,
          output: null,
          error: null,
        },
      }
    case 'agent_thought':
      return {
        ...state,
        thoughts: [
          ...state.thoughts,
          {
            id: event.id,
            at: Date.now(),
            scope: event.scope || 'task',
            taskId: event.task_id,
            content: event.content,
          },
        ],
      }
    case 'task_spawned':
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [event.task.id]: {
            id: event.task.id,
            label: event.task.label,
            agent: event.task.agent,
            status: event.task.status || 'running',
            parallelGroup: event.task.parallel_group || null,
            dependsOn: event.task.depends_on || [],
            toolCalls: [],
            outputs: [],
            retries: 0,
            error: null,
            reason: null,
            history: [{ status: event.task.status || 'running', at: Date.now() }],
          },
        },
      }
    case 'tool_call':
      return {
        ...state,
        tasks: upsertTask(state.tasks, event.task_id, (task) => ({
          ...task,
          toolCalls: [
            ...task.toolCalls,
            {
              callId: event.call_id,
              tool: event.tool,
              inputSummary: event.input_summary,
              outputSummary: null,
              status: 'running',
            },
          ],
        })),
      }
    case 'tool_result':
      return {
        ...state,
        tasks: upsertTask(state.tasks, event.task_id, (task) => ({
          ...task,
          toolCalls: task.toolCalls.map((call) =>
            call.callId === event.call_id
              ? {
                  ...call,
                  outputSummary: event.output_summary,
                  status: event.status || 'complete',
                }
              : call,
          ),
        })),
      }
    case 'partial_output':
      return {
        ...state,
        tasks: upsertTask(state.tasks, event.task_id, (task) => ({
          ...task,
          outputs: [
            ...task.outputs,
            {
              id: `${event.task_id}-${task.outputs.length + 1}`,
              text: event.output,
              isFinal: Boolean(event.is_final),
              at: Date.now(),
            },
          ],
        })),
      }
    case 'task_update':
      return {
        ...state,
        tasks: upsertTask(state.tasks, event.task_id, (task) => {
          const retryIncrement =
            task.status === 'failed' && event.status === 'running' ? 1 : 0
          return {
            ...task,
            status: event.status || task.status,
            error: event.error || null,
            reason: event.reason || null,
            retries: task.retries + retryIncrement,
            history:
              event.status && event.status !== task.status
                ? [...task.history, { status: event.status, at: Date.now() }]
                : task.history,
          }
        }),
      }
    case 'run_complete':
      return {
        ...state,
        run: state.run
          ? {
              ...state.run,
              status: 'complete',
              duration: Date.now() - state.run.startTime,
              output: {
                summary: event.summary,
                citations: event.citations || [],
              },
            }
          : null,
      }
    case 'run_error':
      return {
        ...state,
        run: state.run
          ? {
              ...state.run,
              status: 'failed',
              duration: Date.now() - state.run.startTime,
              error: event.message,
            }
          : null,
      }
    default:
      return state
  }
}
