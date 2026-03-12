import { useEffect, useState } from "react";
import axios from "axios";
import { FiUsers, FiCheckCircle, FiClock } from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // for logout redirect

interface Booking {
  _id: string;
  customer: { name: string; email: string };
  serviceType: string;
  problemDescription: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
}

const StatusChip = ({ status }: { status: Booking["status"] }) => {
  const colors: Record<Booking["status"], string> = {
    PENDING: "bg-yellow-100 text-yellow-800",
    APPROVED: "bg-green-100 text-green-800",
    REJECTED: "bg-red-100 text-red-800",
    COMPLETED: "bg-blue-100 text-blue-800",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[status]}`}>
      {status}
    </span>
  );
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/repair-jobs", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setBookings(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/repair-jobs/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      fetchBookings();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentBookings = bookings.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">SmartFix Admin</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium">Dashboard</span>
            <button
              onClick={handleLogout}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 px-4 py-2 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Floating abstract blobs */}
      <div className="absolute -top-32 -left-32 w-72 h-72 bg-yellow-300/30 rounded-full filter blur-3xl animate-blob"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-yellow-200/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-20 right-20 w-60 h-60 bg-yellow-100/30 rounded-full filter blur-2xl animate-blob animation-delay-1000"></div>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-16">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-5 rounded-3xl shadow flex items-center space-x-4 relative overflow-hidden">
            <FiClock className="text-yellow-500 text-3xl" />
            <div>
              <p className="text-gray-500">Pending Jobs</p>
              <p className="text-xl font-bold">{bookings.filter(b => b.status === "PENDING").length}</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-5 rounded-3xl shadow flex items-center space-x-4 relative overflow-hidden">
            <FiCheckCircle className="text-green-500 text-3xl" />
            <div>
              <p className="text-gray-500">Approved</p>
              <p className="text-xl font-bold">{bookings.filter(b => b.status === "APPROVED").length}</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-5 rounded-3xl shadow flex items-center space-x-4 relative overflow-hidden">
            <FiUsers className="text-blue-500 text-3xl" />
            <div>
              <p className="text-gray-500">Total Customers</p>
              <p className="text-xl font-bold">{new Set(bookings.map(b => b.customer?.email)).size}</p>
            </div>
          </motion.div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-3xl shadow overflow-x-auto relative">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Device</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Problem</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-6">Loading bookings...</td>
                </tr>
              ) : currentBookings.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-6">No bookings found.</td>
                </tr>
              ) : (
                currentBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">{b.customer?.name}</td>
                    <td className="px-6 py-4">{b.serviceType}</td>
                    <td className="px-6 py-4">{b.problemDescription}</td>
                    <td className="px-6 py-4"><StatusChip status={b.status} /></td>
                    <td className="px-6 py-4 text-center space-x-2">
                      {b.status === "PENDING" && (
                        <>
                          <button
                            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                            onClick={() => updateStatus(b._id, "APPROVED")}
                          >
                            Approve
                          </button>
                          <button
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                            onClick={() => updateStatus(b._id, "REJECTED")}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {b.status !== "PENDING" && <span>—</span>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-end items-center p-4 space-x-2">
            {Array.from({ length: Math.ceil(bookings.length / itemsPerPage) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`px-3 py-1 rounded ${
                  page === currentPage
                    ? "bg-yellow-400 text-gray-800"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}