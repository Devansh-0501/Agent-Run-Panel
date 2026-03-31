# Agent Run Panel

React + Tailwind UI that simulates a live multi-agent execution run with task orchestration, parallel work, retries, cancellation, and a highlighted final synthesized output.

## How to run

1. Install dependencies:
   - `npm install`
2. Start development server:
   - `npm run dev`
3. Open the local Vite URL shown in your terminal.

## How to switch fixtures

- Use the fixture dropdown in the control bar:
  - `Success Flow` simulates a full successful orchestration path.
  - `Error Flow` simulates a run that terminates with `run_error`.
- Click `Start Run` to stream events.
- Click `Clear` to reset to empty state.

## Implementation overview

- `src/components/`: UI modules (`AgentRunPanel`, `RunHeader`, `TaskList`, `TaskCard`, `ParallelGroup`, `FinalOutput`, `EmptyState`)
- `src/hooks/useMockRun.js`: central run hook with reducer + timer + mock stream control
- `src/mock/emitter.js`: mock real-time event emitter with random event delays
- `src/mock/fixtures/`: success and error event fixtures
- `src/utils/eventProcessor.js`: reducer/event processor for all lifecycle updates
- `src/utils/selectors.js`: display selectors and formatting helpers

## Known limitations

- Task dependency gating only renders tasks when all dependencies are `complete`; dependency failures are not visualized as a graph.
- Parallel layout is row-based by consecutive `parallel_group` tasks, not a DAG visualization.
- No persistence; all state is in-memory and resets on refresh.
- Event timing is randomized (500-1200ms) and not deterministically replayable.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
