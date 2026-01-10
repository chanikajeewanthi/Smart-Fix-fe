import { Link } from "react-router-dom"

export default function Header() {
  return (
    <header className="bg-dark text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-primary">SmartFix</h1>

        <nav className="space-x-4">
          <Link className="hover:text-primary" to="/">Home</Link>
          <Link className="hover:text-primary" to="/dashboard">Dashboard</Link>
          <Link className="hover:text-primary" to="/repairs">Repairs</Link>
          <Link className="hover:text-primary" to="/booking">Booking</Link>
          <Link className="hover:text-primary" to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
