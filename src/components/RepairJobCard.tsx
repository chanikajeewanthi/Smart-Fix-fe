import { useState } from "react"
import api from "../api/api"
import { useNavigate } from "react-router-dom"

export default function Register() {
  const [form, setForm] = useState<any>({})
  const navigate = useNavigate();

  const submit = async () => {
    await api.post("/auth/register", form)
    navigate("/login")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="card w-full max-w-md">
        <h2 className="title text-center">Register</h2>

        <input className="input" placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />

        <button className="btn w-full mt-4" onClick={submit}>
          Create Account
        </button>
      </div>
    </div>
  )
}
