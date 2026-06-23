import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white px-6 py-4">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-xl font-bold text-blue-400">
            TradeVault
          </h1>
        </div>

        <div className="flex gap-6">

          <Link
            to="/"
            className="hover:text-blue-400 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/add"
            className="hover:text-blue-400 transition"
          >
            Add Trade
          </Link>

          <Link
            to="/history"
            className="hover:text-blue-400 transition"
          >
            History
          </Link>

          <Link
            to="/calendar"
            className="hover:text-blue-400 transition"
          >
            Calendar
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;