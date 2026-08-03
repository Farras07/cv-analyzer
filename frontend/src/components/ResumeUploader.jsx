import { useState, useRef } from 'react'

function ResumeUploader({ onFileChange, selectedFile, onAnalyze, loading, urlJob, setUrlJob }) {
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragActive(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)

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
      <div className="space-y-10">
        <div
          className={`group cursor-pointer rounded-3xl border-2 border-dashed px-10! py-14! text-center transition-all duration-300 ${
            dragActive
              ? "border-black bg-gray-100 shadow-xl scale-[1.01]"
              : "border-gray-300 bg-white hover:border-black hover:shadow-lg"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="mb-6 text-6xl">📄</div>
          <h2 className="text-4xl font-semibold text-slate-900">Upload Your Resume</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">Drag and drop your PDF resume here, or click to select</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        <div className="rounded-[24px] border border-slate-200  p-6 shadow-sm mt-10!">
          <div className="text-center">
            <label htmlFor="url_job" className="text-3xl font-semibold text-white">Glints Job Url</label>
            <p className="mt-2 text-sm leading-6 text-slate-400">Fill glints job url to analyze your CV to the job</p>
          </div>
          <textarea
            id="url_job"
            name="url_job"
            className="mt-5 px-10! py-2! min-h-[120px] w-full rounded-[24px] border border-slate-300 bg-slate-800 p-4 text-base text-white shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            rows="2"
            required
            value={urlJob}
            onChange={(e) => setUrlJob(e.target.value)}
          />
        </div>
      </div>

      {selectedFile && (
        <div className="rounded-[24px] border border-slate-200 bg-white p-6! shadow-sm transition hover:shadow-md">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-500/10 text-2xl text-emerald-600">✓</div>
              <div>
                <p className="text-lg font-semibold text-slate-900">{selectedFile.name}</p>
                <p className="text-sm text-slate-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>

            {urlJob !== '' && (
              <button
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6! py-3! text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                onClick={onAnalyze}
                disabled={loading}
              >
                {loading ? 'Analyzing...' : 'Analyze Resume'}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="rounded-[24px] border border-indigo-100 bg-indigo-50/80 p-6! text-slate-700 shadow-sm">
        <h3 className="text-xl font-semibold text-black">What will be analyzed:</h3>
        <ul className="mt-5 space-y-3! text-sm leading-7">
          <li className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4! text-slate-700 shadow-sm">
            <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">✓</span>
            Resume Structure & Formatting
          </li>
          <li className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4! text-slate-700 shadow-sm">
            <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">✓</span>
            Content Quality & Relevance
          </li>
          <li className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4! text-slate-700 shadow-sm">
            <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">✓</span>
            Overall Score & Recommendations
          </li>
        </ul>
      </div>
    </div>
  )
}

export default ResumeUploader
