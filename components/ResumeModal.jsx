javascript
export default function ResumeModal({ open, onClose }){
  if(!open) return null

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="relative bg-gray-900 w-11/12 md:w-3/4 lg:w-2/3 p-6 rounded shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Resume</h3>
          <button onClick={onClose} className="px-3 py-1 border rounded">Close</button>
        </div>

        <div className="h-[70vh] bg-black">
          {/* PDF embed: replace /resume.pdf with your resume file */}
          <iframe src="/resume.pdf" className="w-full h-full" />
        </div>

        <div className="mt-4 flex justify-end">
          <a href="/resume.pdf" download className="bg-brand px-4 py-2 rounded">Download PDF</a>
        </div>
      </div>
    </div>
  )
}
