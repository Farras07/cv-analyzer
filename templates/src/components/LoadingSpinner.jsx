import './LoadingSpinner.css'

function LoadingSpinner() {
  return (
    <div className="loading-overlay">
      <div className="loading-container">
        <div className="spinner"></div>
        <h2>Analyzing Your Resume</h2>
        <p>Using AI to evaluate your resume...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
