import { useState } from "react"
import api from "../api/api"
import { toast } from "react-hot-toast"

export default function BookingRequest() {
  const [service, setService] = useState("")
  const [date, setDate] = useState("")
  const [loading, setLoading] = useState(false)

  const submitBooking = async () => {
    if (!service || !date) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      setLoading(true)
      const res = await api.post("/bookings", { service, date })
      toast.success("Booking request submitted!")
      setService("")
      setDate("")
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to submit booking")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-lg w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Book a Repair Service
        </h2>

        <label className="block mb-2 font-medium text-gray-700">Service Type</label>
        <select
          value={service}
          onChange={e => setService(e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Select service</option>
          <option value="Laptop Repair">Laptop Repair</option>
          <option value="Phone Repair">Phone Repair</option>
          <option value="Tablet Repair">Tablet Repair</option>
          <option value="Other">Other</option>
        </select>

        <label className="block mb-2 font-medium text-gray-700">Preferred Date</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={submitBooking}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          {loading ? "Submitting..." : "Submit Booking"}
        </button>
      </div>
    </div>
  )
}
