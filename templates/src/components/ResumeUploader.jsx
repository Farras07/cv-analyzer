import { useRef } from 'react'
import './ResumeUploader.css'

function ResumeUploader({ onFileChange, selectedFile, onAnalyze, loading, jobDescription,setJobDescription}) {
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    e.currentTarget.classList.add('drag-over')
  }

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.currentTarget.classList.remove('drag-over')
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        onFileChange(file)
      } else {
        alert('Please upload a PDF file')
      }
    }
  }

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files.length > 0) {
      onFileChange(files[0])
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div 
        className="drop-zone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="text-6xl mb-5 block">📄</div>
        <h2>Upload Your Resume</h2>
        <p>Drag and drop your PDF resume here, or click to select</p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          className="file-input"
        />
      </div>

      <div className='flex flex-col gap-5 w-full '>
            <label className='text-3xl font-bold text-[#667eea] text-center'>Job Description</label>

            <textarea
                name="job_description"
                className="form-control rounded-xl p-4 text-black border border-gray-300"
                rows="5"
                required
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                ></textarea>
        </div>
        {selectedFile && jobDescription !== '' && (
            <div className="file-preview">
            <div className="file-info">
                <span className="file-icon">✓</span>
                <div>
                <p className="file-name">{selectedFile.name}</p>
                <p className="file-size">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
                </div>
            </div>
            <button 
                className="analyze-btn"
                onClick={onAnalyze}
                disabled={loading}
            >
                {loading ? 'Analyzing...' : 'Analyze Resume'}
            </button>
            </div>
        )}

      <div className="info-section">
        <h3>What will be analyzed:</h3>
        <ul>
          <li><span className='check-icon'>✓</span> Resume Structure & Formatting</li>
          <li><span className='check-icon'>✓</span> Content Quality & Relevance</li>
          <li><span className='check-icon'>✓</span> Keyword Optimization</li>
          <li><span className='check-icon'>✓</span> Overall Score & Recommendations</li>
        </ul>
      </div>
    </div>
  )
}

export default ResumeUploader
