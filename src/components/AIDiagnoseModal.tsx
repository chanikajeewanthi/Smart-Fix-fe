import { useState } from "react";
import axios from "axios";

interface AiDiagnoseModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AiDiagnoseModal({ open, onClose }: AiDiagnoseModalProps) {
  const [description, setDescription] = useState("");
  const [deviceType, setDeviceType] = useState("Phone");
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState<{
    suggestion: string;
    estimatedCost: number;
    estimatedTime: string;
  } | null>(null);

  const handleDiagnose = async () => {
    if (!description.trim()) return alert("Please enter the issue description");
    setLoadingAI(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai-diagnose",
        { description, deviceType },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setAiResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Error generating diagnosis");
    } finally {
      setLoadingAI(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center p-4 animate-fadeIn">
      <div className="bg-yellow-50 rounded-3xl shadow-2xl max-w-lg w-full p-6 relative transform hover:scale-105 transition">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-yellow-800 hover:text-yellow-900 font-bold text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-extrabold mb-6 text-yellow-800 text-center">
          🔍 AI Diagnosis
        </h2>

        {/* Device Type */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-yellow-900 mb-1">
            Device Type
          </label>
          <select
            value={deviceType}
            onChange={(e) => setDeviceType(e.target.value)}
            className="border border-yellow-300 px-3 py-2 rounded w-full focus:ring-2 focus:ring-yellow-400 outline-none transition"
          >
            <option>Phone</option>
            <option>Laptop</option>
            <option>Tablet</option>
            <option>Other</option>
          </select>
        </div>

        {/* Issue Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-yellow-900 mb-1">
            Describe the issue
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-yellow-300 px-3 py-2 rounded w-full focus:ring-2 focus:ring-yellow-400 outline-none transition resize-none"
            rows={3}
            placeholder="Explain the problem your device has..."
          />
        </div>

        {/* Diagnose Button */}
        <button
          onClick={handleDiagnose}
          disabled={loadingAI}
          className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition w-full font-semibold mb-4"
        >
          {loadingAI ? "Diagnosing..." : "Diagnose"}
        </button>

        {/* Result */}
        {aiResult && (
          <div className="mt-2 p-4 bg-yellow-100 rounded-2xl shadow-inner border border-yellow-200 animate-fadeIn">
            <p><strong>Suggestion:</strong> {aiResult.suggestion}</p>
            <p><strong>Estimated Cost:</strong> ${aiResult.estimatedCost}</p>
            <p><strong>Estimated Time:</strong> {aiResult.estimatedTime}</p>
          </div>
        )}
      </div>
    </div>
  );
}