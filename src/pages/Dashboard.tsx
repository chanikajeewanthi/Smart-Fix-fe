
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import Header from "../components/Header"
import RepairRequestModal from "../components/RepairRequestModal"

export default function Dashboard() {
  const navigate = useNavigate()
  const [openRequest, setOpenRequest] = useState(false)

  const goToRepairs = () => navigate("/repair-jobs")

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-10">
            Dashboard
          </h1>

          <div className="grid sm:grid-cols-1 md:grid-cols-4 gap-6">
            
            <div
              onClick={() => setOpenRequest(true)}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer border-2 border-indigo-500"
            >
              <h3 className="text-xl font-bold text-indigo-600 mb-2">
                🔧 Place Repair Request
              </h3>
              <p className="text-gray-600 mb-4">
                Submit a repair request with images
              </p>
              <button className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition">
                Request Repair
              </button>
            </div>

            <div
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer"
              onClick={goToRepairs}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                My Repairs
              </h3>
              <p className="text-gray-600 mb-4">
                Track repair progress
              </p>
              <button className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition">
                View Repairs
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                AI Diagnosis
              </h3>
              <p className="text-gray-600 mb-4">
                Smart cost estimation
              </p>
              <button className="bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition">
                Diagnose
              </button>
            </div>

           
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Invoices
              </h3>
              <p className="text-gray-600 mb-4">
                Download PDF bills
              </p>
              <button className="bg-pink-600 text-white py-2 px-4 rounded hover:bg-pink-700 transition">
                View Invoices
              </button>
            </div>
          </div>

          <div className="relative mt-16 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 p-10 flex flex-col md:flex-row items-center justify-between">
            <div className="text-white md:w-1/2">
              <h2 className="text-5xl font-extrabold mb-4">
                Welcome Back!
              </h2>
              <p className="text-lg mb-6">
                Manage repairs, request services, and track progress in one place.
              </p>
              <button
                onClick={() => setOpenRequest(true)}
                className="bg-white text-purple-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition"
              >
                Place Repair Request
              </button>
            </div>

            <div className="md:w-1/2 relative flex justify-center items-center mt-8 md:mt-0">
              <img
                src="/images/laptop.png"
                className="w-44 transform -rotate-6 shadow-xl"
              />
              <img
                src="/images/phone.png"
                className="w-28 absolute top-10 right-0 rotate-12 shadow-xl"
              />
              <img
                src="/images/tablet.png"
                className="w-36 absolute bottom-0 left-10 -rotate-3 shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {openRequest && (
        <RepairRequestModal onClose={() => setOpenRequest(false)} />
      )}
    </>
  )
}

