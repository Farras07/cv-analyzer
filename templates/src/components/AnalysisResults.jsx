import './AnalysisResults.css'

function AnalysisResults({ results }) {
    console.log(results)
  const renderScore = (score) => {
    let color = '#ef4444'
    if (score >= 70) color = '#10b981'
    else if (score >= 50) color = '#f59e0b'
    
    return (
      <div className="score-display">
        <div className="score-circle" style={{ borderColor: color }}>
          <span className="score-value">{score}</span>
          <span className="score-label">%</span>
        </div>
      </div>
    )
  }

  const renderSection = (title, content, icon) => (
    <div className="result-section">
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>{icon}</span> {title}
      </h3>
      <p>{content}</p>
    </div>
  )

  return (
    <div className="analysis-results">
      <h2 className="results-title">Resume Analysis Report</h2>

      {/* Overall Score */}
      {results.match_score && (
        <div className="overall-score-container">
          {renderScore(results.match_score)}
          <div className="score-description">
            <h3>Resume Score</h3>
            <p>Your resume is performing at {results.match_score}%</p>
          </div>
        </div>
      )}

      {/* Summary */}
      {results.summary && renderSection('Summary', results.summary, '📋')}

      {/* Strengths */}
      {results.strengths && (
        <div className="result-section">
          <h3>💪 Strengths</h3>
          <ul className="list-items">
            {Array.isArray(results.strengths) 
              ? results.strengths.map((strength, idx) => (
                  <li key={idx}>{strength}</li>
                ))
              : <li>{results.strengths}</li>
            }
          </ul>
        </div>
      )}

      {/* Areas for missing skills */}
      {results.missing_skills && (
        <div className="result-section improvements">
          <h3>🎯 Missing Skills</h3>
          <ul className="list-items">
            {Array.isArray(results.missing_skills)
              ? results.missing_skills.map((skills, idx) => (
                  <li key={idx}>{skills}</li>
                ))
              : <li>{results.missing_skills}</li>
            }
          </ul>
        </div>
      )}

      {/* Keywords Score */}
      {results.keywords && (
        <div className="result-section">
          <h3>🔑 Keywords Found</h3>
          <div className="keywords-container">
            {Array.isArray(results.keywords)
              ? results.keywords.map((keyword, idx) => (
                  <span key={idx} className="keyword-badge">{keyword}</span>
                ))
              : <span className="keyword-badge">{results.keywords}</span>
            }
          </div>
        </div>
      )}

      {/* Recommendations */}
      {results.suggestions && (
        <div className="result-section recommendations">
          <h3>💡 Recommendations</h3>
          <ul className="list-items">
            {Array.isArray(results.suggestions)
              ? results.suggestions.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))
              : <li>{results.suggestions}</li>
            }
          </ul>
        </div>
      )}

      {/* Generic Data Display */}
      {Object.keys(results).filter(key => 
        !['match_score', 'summary', 'strengths', 'missing_skills', 'keywords', 'suggestions'].includes(key)
      ).length > 0 && (
        <div className="result-section">
          <h3>📊 Additional Analysis</h3>
          <div className="additional-data">
            {Object.entries(results).map(([key, value]) => {
              if (!['match_score', 'summary', 'strengths', 'missing_skills', 'keywords', 'suggestions'].includes(key)) {
                return (
                  <div key={key} className="data-item text-justify">
                    <strong className='text-3xl'>{key.replace(/_/g, ' ')}:</strong>
                    <span className=''>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</span>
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
