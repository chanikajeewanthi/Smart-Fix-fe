
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/api";

// export default function RepairJobs() {
//   const [jobs, setJobs] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogout = () => navigate("/login");

//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const res = await api.get("/repair-jobs/my");
//         setJobs(res.data);
//       } catch (err: any) {
//         setError(err.response?.data?.message || "Failed to load repair jobs");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchJobs();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <p className="text-gray-500 text-lg">Loading your repair jobs...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <p className="text-red-500 text-lg">{error}</p>
//       </div>
//     );
//   }

//   if (jobs.length === 0) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <p className="text-gray-600 text-lg">
//           No repair jobs found. Submit a repair request first!
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 relative overflow-hidden">
//       {/* Navbar */}
//       <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-gray-800">SmartFix</h1>
//           <div className="flex items-center gap-4">
//             <span className="text-gray-700 font-medium">Home</span>
//             <span className="text-gray-700 font-medium">My Repairs</span>
//             <button
//               onClick={handleLogout}
//               className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 px-4 py-2 rounded-lg font-semibold transition"
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Floating shapes */}
//       <div className="absolute -top-32 -left-32 w-72 h-72 bg-yellow-300/30 rounded-full filter blur-3xl animate-blob"></div>
//       <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-yellow-200/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
//       <div className="absolute top-20 right-20 w-60 h-60 bg-yellow-100/30 rounded-full filter blur-2xl animate-blob animation-delay-1000"></div>

//       {/* Page Title */}
//       <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center animate-fadeIn mt-28">
//         My Repair Jobs
//       </h2>

//       {/* Cards Grid */}
//       <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
//         {jobs.map((job) => (
//           <div
//             key={job._id}
//             className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transform hover:scale-105 transition relative overflow-hidden animate-fadeIn"
//           >
//             {/* Top floating icon circle */}
//             <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center text-xl mb-4 absolute top-4 right-4 shadow-md">
//               🔧
//             </div>

//             <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.serviceType}</h3>
//             <p className="text-gray-600 mb-2">
//               <span className="font-medium">Problem:</span> {job.problemDescription}
//             </p>
//             <p className="text-gray-600 mb-2">
//               <span className="font-medium">Status:</span> {job.status}
//             </p>
//             {job.aiDiagnosis && (
//               <p className="text-gray-500 mb-2">
//                 <span className="font-medium">AI Diagnosis:</span> {job.aiDiagnosis}
//               </p>
//             )}

//             <div className="mt-6 flex flex-wrap gap-2">
//               {!job.aiDiagnosis && (
//                 <button
//                   className="bg-yellow-400 text-gray-800 px-4 py-2 rounded-lg hover:bg-yellow-500 transition font-semibold"
//                   onClick={async () => {
//                     const res = await api.post(`/repair-jobs/${job._id}/ai-diagnosis`);
//                     setJobs((prev) =>
//                       prev.map((j) =>
//                         j._id === job._id ? { ...j, aiDiagnosis: res.data.data } : j
//                       )
//                     );
//                   }}
//                 >
//                   Generate AI Diagnosis
//                 </button>
//               )}

//               <button
//                 className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition font-semibold"
//                 onClick={() =>
//                   window.open(`http://localhost:5000/api/repair-jobs/${job._id}/invoice`)
//                 }
//               >
//                 Download Invoice
//               </button>
//             </div>

//             {/* Decorative floating circles */}
//             <div className="absolute -top-10 -left-10 w-16 h-16 bg-yellow-100/50 rounded-full filter blur-2xl animate-blob animation-delay-1500"></div>
//             <div className="absolute bottom-6 right-6 w-20 h-20 bg-yellow-200/40 rounded-full filter blur-2xl animate-blob animation-delay-2500"></div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// src/pages/RepairJobs.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { FiArrowLeft } from "react-icons/fi"; // modern icon

export default function RepairJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => navigate("/login");
  const handleBack = () => navigate(-1);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/repair-jobs/my");
        setJobs(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load repair jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-gray-500 text-lg">Loading your repair jobs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-gray-600 text-lg">
          No repair jobs found. Submit a repair request first!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* Modern animated back button */}
            <button
              onClick={handleBack}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1 motion-safe:animate-bounce"
            >
              <FiArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">SmartFix</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium">Home</span>
            <span className="text-gray-700 font-medium">My Repairs</span>
            <button
              onClick={handleLogout}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 px-4 py-2 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Floating shapes */}
      <div className="absolute -top-32 -left-32 w-72 h-72 bg-yellow-300/30 rounded-full filter blur-3xl animate-blob"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-yellow-200/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-20 right-20 w-60 h-60 bg-yellow-100/30 rounded-full filter blur-2xl animate-blob animation-delay-1000"></div>

      {/* Page Title */}
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center animate-fadeIn mt-28">
        My Repair Jobs
      </h2>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transform hover:scale-105 transition relative overflow-hidden animate-fadeIn"
          >
            {/* Top floating icon circle */}
            <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center text-xl mb-4 absolute top-4 right-4 shadow-md">
              🔧
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.serviceType}</h3>
            <p className="text-gray-600 mb-2">
              <span className="font-medium">Problem:</span> {job.problemDescription}
            </p>
            <p className="text-gray-600 mb-2">
              <span className="font-medium">Status:</span> {job.status}
            </p>
            {job.aiDiagnosis && (
              <p className="text-gray-500 mb-2">
                <span className="font-medium">AI Diagnosis:</span> {job.aiDiagnosis}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {!job.aiDiagnosis && (
                <button
                  className="bg-yellow-400 text-gray-800 px-4 py-2 rounded-lg hover:bg-yellow-500 transition font-semibold"
                  onClick={async () => {
                    const res = await api.post(`/repair-jobs/${job._id}/ai-diagnosis`);
                    setJobs((prev) =>
                      prev.map((j) =>
                        j._id === job._id ? { ...j, aiDiagnosis: res.data.data } : j
                      )
                    );
                  }}
                >
                  Generate AI Diagnosis
                </button>
              )}

              <button
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition font-semibold"
                onClick={() =>
                  window.open(`http://localhost:5000/api/repair-jobs/${job._id}/invoice`)
                }
              >
                Download Invoice
              </button>
            </div>

            {/* Decorative floating circles */}
            <div className="absolute -top-10 -left-10 w-16 h-16 bg-yellow-100/50 rounded-full filter blur-2xl animate-blob animation-delay-1500"></div>
            <div className="absolute bottom-6 right-6 w-20 h-20 bg-yellow-200/40 rounded-full filter blur-2xl animate-blob animation-delay-2500"></div>
          </div>
        ))}
      </div>
    </div>
  );
}