
import { useEffect, useState } from "react"
import api from "../api/api"

export default function RepairJobs() {
  const [jobs, setJobs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/repair-jobs/my")
        setJobs(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load repair jobs")
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg">Loading your repair jobs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600 text-lg">No repair jobs found. Submit a repair request first!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">My Repair Jobs</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map(job => (
          <div key={job._id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.serviceType}</h3>
            <p className="text-gray-600 mb-2"><span className="font-medium">Problem:</span> {job.problemDescription}</p>
            <p className="text-gray-600 mb-2"><span className="font-medium">Status:</span> {job.status}</p>
            {job.aiDiagnosis && (
              <p className="text-gray-500 mb-2"><span className="font-medium">AI Diagnosis:</span> {job.aiDiagnosis}</p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {!job.aiDiagnosis && (
                <button
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  onClick={async () => {
                    const res = await api.post(`/repair-jobs/${job._id}/ai-diagnosis`);
                    setJobs(prev => prev.map(j => j._id === job._id ? { ...j, aiDiagnosis: res.data.data } : j));
                  }}
                >
                  Generate AI Diagnosis
                </button>
              )}

              <button
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                onClick={() => window.open(`http://localhost:5000/api/repair-jobs/${job._id}/invoice`)}
              >
                Download Invoice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
