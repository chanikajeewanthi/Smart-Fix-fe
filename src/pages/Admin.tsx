import { useEffect, useState } from "react"
import api from "../api/api"

export default function Admin() {
  const [users, setUsers] = useState<any[]>([])
  const [repairs, setRepairs] = useState<any[]>([])

  useEffect(() => {
    api.get("/admin/stats")
      .then(res => {
        setUsers(res.data.users)
        setRepairs(res.data.repairs)
      })
      .catch(err => alert("Failed to load admin data: " + err.response?.data?.message))
  }, [])

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold">Admin Panel</h2>

      <h3 className="mt-5 font-semibold">All Users</h3>
      <ul>
        {users.map(user => (
          <li key={user._id}>
            {user.name} - {user.email} - {user.role}
          </li>
        ))}
      </ul>

      <h3 className="mt-5 font-semibold">All Repair Jobs</h3>
      <ul>
        {repairs.map(r => (
          <li key={r._id}>
            {r.customer?.name} - {r.description || "No description"} - {r.status}
          </li>
        ))}
      </ul>
    </div>
  )
}
