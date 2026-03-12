import { useNavigate } from "react-router-dom";
import { useState } from "react";
import RepairRequestModal from "../components/RepairRequestModal";
import AiDiagnosisModal from "../components/AIDiagnoseModal";

export default function Dashboard() {
  const navigate = useNavigate();
  const [openRequest, setOpenRequest] = useState(false);
  const [openAI, setOpenAI] = useState(false);

  const handleLogout = () => navigate("/login");
  const goToRepairs = () => navigate("/repair-jobs");

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 glass backdrop-blur-md border border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 p-2 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">🔧</span>
            </div>
            <span className="text-xl font-extrabold uppercase">SmartFix</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button onClick={handleLogout} className="px-5 py-2 text-sm font-semibold hover:text-yellow-400 transition">
              Logout
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-600">U</div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="pt-28 min-h-screen bg-background-light dark:bg-background-dark relative overflow-hidden text-gray-800 dark:text-gray-100 font-display">
        {/* Abstract floating shapes */}
        <div className="absolute -top-32 -left-32 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-yellow-200/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-yellow-100/20 rounded-full blur-2xl animate-blob animation-delay-1000"></div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Hero Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 p-12 rounded-3xl glass border border-white/10 shadow-2xl overflow-hidden animate-fadeIn">
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/20 w-fit mb-4">
                <span className="h-2 w-2 rounded-full bg-yellow-400 block"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">v2.0 is now live</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black mb-4">
                Repair & <span className="text-yellow-400">Track</span> Devices
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Submit requests, track repairs, and get AI-powered estimates in one place.
              </p>
              <button
                onClick={() => setOpenRequest(true)}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 px-6 py-3 rounded-xl font-bold transition"
              >
                Start Repair Request
              </button>
            </div>

            {/* Hero abstract shapes */}
            <div className="md:w-1/2 relative flex justify-center mt-10 md:mt-0 gap-4">
              <div className="w-36 h-36 bg-yellow-400 rounded-xl shadow-lg animate-float"></div>
              <div className="w-28 h-28 bg-yellow-300 rounded-full shadow-md animate-float animation-delay-1000"></div>
              <div className="w-20 h-20 bg-yellow-200 rounded-lg shadow-md animate-float animation-delay-2000"></div>
            </div>
          </div>

          {/* Cards Section */}
          <div className="grid sm:grid-cols-1 md:grid-cols-4 gap-6 mt-16">
            {/* Repair Request */}
            <Card
              color="yellow-400"
              emoji="🔧"
              title="Repair Request"
              description="Submit a device repair request"
              onClick={() => setOpenRequest(true)}
            />

            {/* My Repairs */}
            <Card
              color="yellow-300"
              emoji="📋"
              title="My Repairs"
              description="Track repair progress"
              onClick={goToRepairs}
            />

            {/* AI Diagnosis */}
            <Card
              color="yellow-200"
              emoji="🤖"
              title="AI Diagnosis"
              description="Smart repair cost estimation"
              onClick={() => setOpenAI(true)}
            />

            {/* Invoices */}
            <Card
              color="yellow-100"
              emoji="🧾"
              title="Invoices"
              description="Download repair invoices"
              onClick={() => alert("Invoices coming soon")}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      {openRequest && <RepairRequestModal onClose={() => setOpenRequest(false)} />}
      {openAI && <AiDiagnosisModal open={openAI} onClose={() => setOpenAI(false)} />}
    </>
  );
}

// Reusable Card Component
function Card({ color, emoji, title, description, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className={`bg-white shadow-md rounded-2xl p-6 hover:scale-105 transform transition cursor-pointer`}
    >
      <div className={`w-12 h-12 bg-${color} rounded-full flex items-center justify-center mb-4 text-xl`}>
        {emoji}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-4">{description}</p>
      <button className={`bg-${color} text-gray-800 px-4 py-2 rounded-lg hover:opacity-90 transition`}>
        {title.includes("Repair") ? "Request" : title.includes("Repairs") ? "View Repairs" : title.includes("AI") ? "Diagnose" : "View Bills"}
      </button>
    </div>
  );
}

