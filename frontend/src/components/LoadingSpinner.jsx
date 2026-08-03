function LoadingSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm">
      <div className="rounded-[32px] bg-white p-10! text-center shadow-2xl shadow-slate-950/30">
        <div className="mx-auto! mb-8! h-16 w-16 rounded-full border-8 border-slate-200 border-t-indigo-600 animate-spin"></div>
        <h2 className="text-2xl font-semibold text-slate-900">Analyzing Your Resume</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">Using AI to evaluate your resume...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
