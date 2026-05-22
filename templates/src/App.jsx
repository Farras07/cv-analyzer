import { useState } from 'react'
import axios from 'axios'
import './App.css'
import ResumeUploader from './components/ResumeUploader'
import AnalysisResults from './components/AnalysisResults'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const [file, setFile] = useState(null)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [jobDescription, setJobDescription] = useState('')

  const handleFileChange = (selectedFile) => {
    setFile(selectedFile)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a file first')
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('resume', file)
    formData.append('job_description', jobDescription)
    

    try {
      const response = await axios.post('http://localhost:8000/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      setResults(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze resume')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFile(null)
    setResults(null)
    setError(null)
  }

  return (
    <div className="min-h-screen flex flex-col py-10 px-5 gap-5">
      <div className="text-white text-center flex flex-col gap-2">
        <h1 className='text-5xl text-shadow-2xs text-shadow-black'>🤖 AI Resume Analyzer</h1>
        <p className='text-2xl'>Get instant insights and recommendations for your resume</p>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="main-content">
        {!results ? (
            <>
                <div className="uploader-section">
                <ResumeUploader 
                    onFileChange={handleFileChange}
                    selectedFile={file}
                    onAnalyze={handleAnalyze}
                    loading={loading}
                    jobDescription={jobDescription}
                    setJobDescription={setJobDescription}
                />
                {/* <label>Job Description</label>

                <textarea
                    name="job_description"
                    className="form-control"
                    rows="8"
                    required
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                ></textarea> */}
                </div>
            </>
        ) : (
          <div className="results-section">
            <button className="reset-btn" onClick={handleReset}>← Analyze Another Resume</button>
            <AnalysisResults results={results} />
          </div>
        )}

        {loading && <LoadingSpinner />}
      </div>

      <div className="footer">
        <p>Made by Farras Hafish Zidane</p>
      </div>
    </div>
  )
}

export default App
