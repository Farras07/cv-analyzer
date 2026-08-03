import { useState } from 'react'
import axios from 'axios'
import ResumeUploader from '../components/ResumeUploader'
import AnalysisResults from '../components/AnalysisResults'
import LoadingSpinner from '../components/LoadingSpinner'
import Layout from "@/Layout"
import Typography from '@/components/Typography'

export default function Analyze() {
  const [file, setFile] = useState(null)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [urlJob, setUrlJob] = useState('')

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
    formData.append('url', urlJob)
    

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
    <Layout>
      <div className="min-h-screen flex flex-col py-[40px]! px-20px!">
        <div className="text-center text-white mb-10! animate-[slideDown_0.6s_ease]">
          <Typography variant='h3' color='white' weight='bold'>🤖 AI CV To Job Analyzer</Typography>
          <Typography variant='p' color='lightgray'>Get instant insights and recommendations for your resume</Typography>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="flex flex-1 flex-col justify-center w-full max-w-[900px] mx-auto!">
          {!results ? (
            <div className="bg-black/30 rounded-[16px] shadow-cust shadow-white/40 inset-shadow-sm p-[40px]! fade-in delay-500 ease-in">
              <ResumeUploader 
                  onFileChange={handleFileChange}
                  selectedFile={file}
                  onAnalyze={handleAnalyze}
                  loading={loading}
                  urlJob={urlJob}
                  setUrlJob={setUrlJob}
              />
            </div>
          ) : (
            <div className="bg-white rounded-[16px] p-[30px]! animate-[slideDown_0.6s_ease] shadow-xl">
              <button className="reset-btn p-3! mb-3!" onClick={handleReset}>← Analyze Another Resume</button>
              <AnalysisResults results={results} />
            </div>
          )}

          {loading && <LoadingSpinner />}
        </div>

        <div className="footer">
          <p>Made by Farras Hafish Zidane</p>
        </div>
      </div>
    </Layout>
  )
}
