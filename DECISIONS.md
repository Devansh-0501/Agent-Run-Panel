# DECISIONS

## Agent thoughts visibility

### Decision

Thoughts are shown as collapsible, low-emphasis UI in two places:
- global/coordinator/system thoughts in a dedicated `ThoughtsPanel`
- task-level thoughts inside each `TaskCard`

### Reasoning

Thoughts are useful for trust and explainability, but they should not overpower task status and outputs. Collapsible sections preserve context while keeping the main flow readable for non-technical users.

### When we would change it

If users need deeper debugging, we would expose thoughts by default and add search/filter by scope and timestamp.

---

## Parallel layout approach

### Decision

Tasks sharing the same `parallel_group` are rendered side-by-side inside a dedicated `ParallelGroup` container with a visual cue.

### Reasoning

A card grid communicates concurrent work clearly without requiring a complex graph. It is easier to scan and explain than node-link diagrams for analyst users.

### When we would change it

If parallel branches become deeply nested, we would move to a timeline or DAG view with explicit branch join points.

---

## Partial output handling

### Decision

Every `partial_output` event is stored; the latest output is shown inline, while previous outputs are kept in a collapsible "Older outputs" section.

### Reasoning

This balances live signal visibility with history access. Users see the current state instantly but can audit intermediate reasoning when needed.

### When we would change it

If outputs become long/streaming token-by-token, we would add truncation, diffing, and progressive rendering controls.

---

## Cancelled state UX

### Decision

`cancelled` tasks with reason `sufficient_data` are presented as neutral-positive ("Stopped early (sufficient data)") using amber/neutral styling, not red error styling.

### Reasoning

This cancellation is expected optimization, not failure. Neutral-positive treatment avoids eroding trust and better reflects system efficiency.

### When we would change it

If cancellations can also represent user-aborts or policy blocks, we would introduce distinct cancellation subtypes with separate visuals.

---

## Dependency handling

### Decision

Tasks are stored in state as soon as spawned, but rendered only after all `depends_on` tasks are `complete`.

### Reasoning

This enforces logical reveal order without graph complexity and prevents analysts from seeing tasks that should not yet be active.

### When we would change it

If users need full foresight, we would display blocked tasks with a "waiting on dependencies" badge instead of hiding them.
