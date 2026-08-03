function AnalysisResults({ results }) {
  const renderScore = (score) => {
    let color = '#ef4444'
    if (score >= 70) color = '#10b981'
    else if (score >= 50) color = '#f59e0b'

    return (
      <div className="shrink-0">
        <div
          className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-8 bg-white shadow-lg"
          style={{ borderColor: color }}
        >
          <span className="text-5xl font-extrabold text-slate-900">{score}</span>
          <span className="text-2xl font-semibold text-slate-500">%</span>
        </div>
      </div>
    )
  }

  const renderSection = (title, content, icon, variant = 'indigo') => {
    const variantStyles = {
      indigo: 'border-indigo-500 bg-white/95 text-slate-800',
      amber: 'border-amber-400 bg-amber-50/80 text-amber-700',
      emerald: 'border-emerald-500 bg-emerald-50/80 text-emerald-700',
    }

    return (
      <div className={`rounded-[24px] border-l-4 p-6! shadow-sm transition hover:-translate-y-[1px] hover:shadow-md ${variantStyles[variant]}`}>
        <h3 className="mb-4 flex items-center gap-3 text-xl font-semibold">
          <span>{icon}</span> {title}
        </h3>
        <p className="text-slate-600 leading-7">{content}</p>
      </div>
    )
  }

  const renderListSection = (title, items, icon, variant = 'indigo') => {
    const variantStyles = {
      indigo: 'border-indigo-500 bg-white/95 text-slate-800',
      amber: 'border-amber-400 bg-amber-50/80 text-amber-700',
      emerald: 'border-emerald-500 bg-emerald-50/80 text-emerald-700',
    }

    return (
      <div className={`rounded-[24px] border-l-4 p-6! shadow-sm transition hover:-translate-y-[1px] hover:shadow-md ${variantStyles[variant]}`}>
        <h3 className="mb-4 text-xl font-semibold">{icon} {title}</h3>
        <ul className="space-y-3!">
          {Array.isArray(items)
            ? items.map((item, idx) => (
                <li key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 px-4! py-3! text-slate-700 shadow-sm">
                  {item}
                </li>
              ))
            : (
                <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4! py-3! text-slate-700 shadow-sm">
                  {items}
                </li>
              )}
        </ul>
      </div>
    )
  }

  return (
    <div className="space-y-8!">
      <h2 className="text-center text-4xl font-bold text-slate-900">Resume Analysis Report</h2>

      {results.match_score && (
        <div className="flex flex-col items-center gap-8 rounded-[28px] bg-indigo-50/80 p-8! shadow-lg md:flex-row md:justify-center">
          {renderScore(results.match_score)}
          <div className="max-w-2xl text-center md:text-left">
            <h3 className="text-2xl font-semibold text-slate-900">Resume Score</h3>
            <p className="mt-3 text-slate-600 leading-7">Your resume is performing at {results.match_score}%</p>
          </div>
        </div>
      )}

      {results.summary && renderSection('Summary', results.summary, '📋')}

      {results['structure & formatting'] && renderSection('Structure & Formatting', results['structure & formatting'], '🖋️')}

      {results.strengths && renderListSection('Strengths', results.strengths, '💪')}

      {results.missing_skills && renderListSection('Missing Skills', results.missing_skills, '🎯', 'amber')}

      {results.keywords && (
        <div className="rounded-[24px] border-l-4 border-indigo-500 bg-white/95 p-6! shadow-sm transition hover:-translate-y-[1px] hover:shadow-md">
          <h3 className="mb-4 text-xl font-semibold text-indigo-600">🔑 Keywords Found</h3>
          <div className="flex flex-wrap gap-3">
            {Array.isArray(results.keywords)
              ? results.keywords.map((keyword, idx) => (
                  <span key={idx} className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm">
                    {keyword}
                  </span>
                ))
              : (
                  <span className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm">
                    {results.keywords}
                  </span>
                )}
          </div>
        </div>
      )}

      {results.suggestions && renderListSection('Recommendations', results.suggestions, '💡', 'emerald')}

      {Object.keys(results).filter(key =>
        !['match_score', 'summary', 'strengths', 'missing_skills', 'keywords', 'suggestions', 'structure & formatting'].includes(key)
      ).length > 0 && (
        <div className="rounded-[24px] border-l-4 border-indigo-500 bg-white/95 p-6! shadow-sm transition hover:-translate-y-[1px] hover:shadow-md">
          <h3 className="mb-4 text-xl font-semibold text-indigo-600">📊 Additional Analysis</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {Object.entries(results).map(([key, value]) => {
              if (!['match_score', 'summary', 'strengths', 'missing_skills', 'keywords', 'suggestions', 'structure & formatting'].includes(key)) {
                return (
                  <div key={key} className="rounded-3xl border border-slate-200 bg-slate-50 p-4! text-slate-700 shadow-sm">
                    <div className="mb-2 text-lg font-semibold text-indigo-600 capitalize">{key.replace(/_/g, ' ')}:</div>
                    <div className="text-sm leading-6">{typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}</div>
                  </div>
                )
              }
              return null
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalysisResults
