export default function FinalOutput({ output }) {
  if (!output) return null

  return (
    <section className="rounded-xl border border-emerald-300 bg-emerald-50 p-5 shadow-sm">
      <h3 className="text-base font-semibold text-emerald-900">Final Synthesized Output</h3>
      <p className="mt-2 text-sm text-emerald-900">{output.summary}</p>
      <div className="mt-4">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
          Citations
        </h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-emerald-900">
          {output.citations.map((citation) => (
            <li key={citation}>{citation}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
