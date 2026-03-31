export const errorFlowEvents = [
  {
    type: 'run_started',
    run_id: 'run_error_001',
    query: 'Assess fraud risk concentration by merchant type.',
  },
  {
    type: 'agent_thought',
    id: 'err_th_001',
    scope: 'system',
    task_id: null,
    content: 'Data freshness checks passed, proceeding with staged analysis.',
  },
  {
    type: 'task_spawned',
    task: {
      id: 'e_001',
      label: 'Load transaction baseline',
      agent: 'data-agent',
      status: 'running',
      parallel_group: null,
      depends_on: [],
    },
  },
  {
    type: 'partial_output',
    task_id: 'e_001',
    is_final: true,
    output: 'Loaded 1.2M transactions and 48 merchant categories.',
  },
  { type: 'task_update', task_id: 'e_001', status: 'complete' },
  {
    type: 'task_spawned',
    task: {
      id: 'e_002',
      label: 'Evaluate geo anomaly clusters',
      agent: 'risk-agent',
      status: 'running',
      parallel_group: 'err_pg',
      depends_on: ['e_001'],
    },
  },
  {
    type: 'task_spawned',
    task: {
      id: 'e_003',
      label: 'Cross-check merchant fraud vectors',
      agent: 'rules-agent',
      status: 'complete',
      parallel_group: 'err_pg',
      depends_on: ['e_001'],
    },
  },
  {
    type: 'partial_output',
    task_id: 'e_003',
    is_final: true,
    output: 'Top risk categories identified: digital goods and travel.',
  },
  {
    type: 'task_spawned',
    task: {
      id: 'e_004',
      label: 'Synthesize risk playbook',
      agent: 'coordinator-agent',
      status: 'pending',
      parallel_group: null,
      depends_on: ['e_002', 'e_003'],
    },
  },
  {
    type: 'run_error',
    message:
      'Upstream model service timed out before geo anomaly task finished.',
  },
]
