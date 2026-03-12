import { useState } from "react";
import api from "../api/api";
import { toast } from "react-hot-toast";

interface Props {
  onClose: () => void;
}

export default function RepairRequestModal({ onClose }: Props) {
  const [serviceType, setServiceType] = useState<string>("");
  const [problemDescription, setProblemDescription] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const submitRequest = async () => {
    if (!serviceType || !problemDescription) {
      toast.error("All fields are required");
      return;
    }

    const formData = new FormData();
    formData.append("serviceType", serviceType);
    formData.append("problemDescription", problemDescription);
    if (image) formData.append("image", image);

    try {
      setLoading(true);
      await api.post("/repair-jobs", formData);
      toast.success("Repair request submitted");
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-yellow-50 rounded-3xl p-8 w-full max-w-md shadow-2xl border border-yellow-200 transform hover:scale-105 transition">
        <h2 className="text-2xl font-extrabold mb-6 text-center text-yellow-800">
          🔧 Place Repair Request
        </h2>

        <select
          className="w-full p-3 border border-yellow-300 rounded-lg mb-4 focus:ring-2 focus:ring-yellow-400 outline-none transition"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="">Select device</option>
          <option>Laptop</option>
          <option>Mobile</option>
          <option>Tablet</option>
        </select>

        <textarea
          className="w-full p-3 border border-yellow-300 rounded-lg mb-4 focus:ring-2 focus:ring-yellow-400 outline-none transition resize-none"
          rows={3}
          placeholder="Describe the problem..."
          value={problemDescription}
          onChange={(e) => setProblemDescription(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setImage(file);
              setPreview(URL.createObjectURL(file));
            }
          }}
          className="mb-4"
        />

        {preview && (
          <img
            src={preview}
            className="w-full h-40 object-cover rounded-xl mb-4 shadow-md border border-yellow-200"
          />
        )}

        <div className="flex gap-4">
          <button
            onClick={submitRequest}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition font-semibold"
          >
            {loading ? "Uploading..." : "Submit"}
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-yellow-100 text-yellow-800 py-3 rounded-xl hover:bg-yellow-200 transition font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}